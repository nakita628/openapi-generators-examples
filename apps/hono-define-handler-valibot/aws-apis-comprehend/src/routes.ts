import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const StringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type String = v.InferOutput<typeof StringSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const DominantLanguageSchema = v.pipe(
  v.partial(
    v.object({
      LanguageCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The RFC 5646 language code for the dominant language. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns the code for the dominant language in the input text and the level of confidence that Amazon Comprehend has in the accuracy of the detection.',
  ),
)

export type DominantLanguage = v.InferOutput<typeof DominantLanguageSchema>

export const ListOfDominantLanguagesSchema = v.array(DominantLanguageSchema)

export type ListOfDominantLanguages = v.InferOutput<typeof ListOfDominantLanguagesSchema>

export const BatchDetectDominantLanguageItemResultSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The zero-based index of the document in the input list.')),
      ]),
      Languages: v.intersect([
        ListOfDominantLanguagesSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more <a>DominantLanguage</a> objects describing the dominant languages in the document.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  ),
)

export type BatchDetectDominantLanguageItemResult = v.InferOutput<
  typeof BatchDetectDominantLanguageItemResultSchema
>

export const ListOfDetectDominantLanguageResultSchema = v.array(
  BatchDetectDominantLanguageItemResultSchema,
)

export type ListOfDetectDominantLanguageResult = v.InferOutput<
  typeof ListOfDetectDominantLanguageResultSchema
>

export const BatchItemErrorSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The zero-based index of the document in the input list.')),
      ]),
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The numeric error code of the error.')),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A text description of the error.')),
      ]),
    }),
  ),
  v.description(
    'Describes an error that occurred while processing a document in a batch. The operation returns on <code>BatchItemError</code> object for each document that contained an error.',
  ),
)

export type BatchItemError = v.InferOutput<typeof BatchItemErrorSchema>

export const BatchItemErrorListSchema = v.array(BatchItemErrorSchema)

export type BatchItemErrorList = v.InferOutput<typeof BatchItemErrorListSchema>

export const BatchDetectDominantLanguageResponseSchema = v.object({
  ResultList: v.intersect([
    ListOfDetectDominantLanguageResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      ),
    ),
  ]),
  ErrorList: v.intersect([
    BatchItemErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      ),
    ),
  ]),
})

export type BatchDetectDominantLanguageResponse = v.InferOutput<
  typeof BatchDetectDominantLanguageResponseSchema
>

export const CustomerInputStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type CustomerInputString = v.InferOutput<typeof CustomerInputStringSchema>

export const CustomerInputStringListSchema = v.pipe(
  v.array(CustomerInputStringSchema),
  v.minLength(1),
)

export type CustomerInputStringList = v.InferOutput<typeof CustomerInputStringListSchema>

export const BatchDetectDominantLanguageRequestSchema = v.object({
  TextList: v.intersect([
    CustomerInputStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. Each document should contain at least 20 characters. The maximum size of each document is 5 KB.',
      ),
    ),
  ]),
})

export type BatchDetectDominantLanguageRequest = v.InferOutput<
  typeof BatchDetectDominantLanguageRequestSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const TextSizeLimitExceededExceptionSchema = v.any()

export type TextSizeLimitExceededException = v.InferOutput<
  typeof TextSizeLimitExceededExceptionSchema
>

export const BatchSizeLimitExceededExceptionSchema = v.any()

export type BatchSizeLimitExceededException = v.InferOutput<
  typeof BatchSizeLimitExceededExceptionSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const EntityTypeSchema = v.picklist([
  'PERSON',
  'LOCATION',
  'ORGANIZATION',
  'COMMERCIAL_ITEM',
  'EVENT',
  'DATE',
  'QUANTITY',
  'TITLE',
  'OTHER',
])

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const ChildBlockSchema = v.pipe(
  v.partial(
    v.object({
      ChildBlockId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique identifier for the child block.')),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Offset of the start of the child block within its parent block.'),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Offset of the end of the child block within its parent block.'),
        ),
      ]),
    }),
  ),
  v.description('Nested block contained within a block.'),
)

export type ChildBlock = v.InferOutput<typeof ChildBlockSchema>

export const ListOfChildBlocksSchema = v.array(ChildBlockSchema)

export type ListOfChildBlocks = v.InferOutput<typeof ListOfChildBlocksSchema>

export const BlockReferenceSchema = v.pipe(
  v.partial(
    v.object({
      BlockId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique identifier for the block.')),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Offset of the start of the block within its parent block.')),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Offset of the end of the block within its parent block.')),
      ]),
      ChildBlocks: v.intersect([
        ListOfChildBlocksSchema,
        v.pipe(v.any(), v.description('List of child blocks within this block.')),
      ]),
    }),
  ),
  v.description('A reference to a block. '),
)

export type BlockReference = v.InferOutput<typeof BlockReferenceSchema>

export const ListOfBlockReferencesSchema = v.array(BlockReferenceSchema)

export type ListOfBlockReferences = v.InferOutput<typeof ListOfBlockReferencesSchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          ),
        ),
      ]),
      Type: v.intersect([
        EntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The entity type. For entity detection using the built-in model, this field contains one of the standard entity types listed below.</p> <p>For custom entity detection, this field contains one of the entity types that you specified when you trained your custom model.</p>',
          ),
        ),
      ]),
      Text: v.intersect([StringSchema, v.pipe(v.any(), v.description('The text of the entity.'))]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The zero-based offset from the beginning of the source text to the first character in the entity.</p> <p>This field is empty for non-text input.</p>',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The zero-based offset from the beginning of the source text to the last character in the entity.</p> <p>This field is empty for non-text input.</p>',
          ),
        ),
      ]),
      BlockReferences: v.intersect([
        ListOfBlockReferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to each block for this entity. This field is empty for plain-text input.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p>Provides information about an entity. </p> <p> </p>'),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const ListOfEntitiesSchema = v.array(EntitySchema)

export type ListOfEntities = v.InferOutput<typeof ListOfEntitiesSchema>

export const BatchDetectEntitiesItemResultSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The zero-based index of the document in the input list.')),
      ]),
      Entities: v.intersect([
        ListOfEntitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more <a>Entity</a> objects, one for each entity detected in the document.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  ),
)

export type BatchDetectEntitiesItemResult = v.InferOutput<
  typeof BatchDetectEntitiesItemResultSchema
>

export const ListOfDetectEntitiesResultSchema = v.array(BatchDetectEntitiesItemResultSchema)

export type ListOfDetectEntitiesResult = v.InferOutput<typeof ListOfDetectEntitiesResultSchema>

export const BatchDetectEntitiesResponseSchema = v.object({
  ResultList: v.intersect([
    ListOfDetectEntitiesResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      ),
    ),
  ]),
  ErrorList: v.intersect([
    BatchItemErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      ),
    ),
  ]),
})

export type BatchDetectEntitiesResponse = v.InferOutput<typeof BatchDetectEntitiesResponseSchema>

export const LanguageCodeSchema = v.picklist([
  'en',
  'es',
  'fr',
  'de',
  'it',
  'pt',
  'ar',
  'hi',
  'ja',
  'ko',
  'zh',
  'zh-TW',
])

export type LanguageCode = v.InferOutput<typeof LanguageCodeSchema>

export const BatchDetectEntitiesRequestSchema = v.object({
  TextList: v.intersect([
    CustomerInputStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      ),
    ),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type BatchDetectEntitiesRequest = v.InferOutput<typeof BatchDetectEntitiesRequestSchema>

export const UnsupportedLanguageExceptionSchema = v.any()

export type UnsupportedLanguageException = v.InferOutput<typeof UnsupportedLanguageExceptionSchema>

export const KeyPhraseSchema = v.pipe(
  v.partial(
    v.object({
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The text of a key noun phrase.')),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based offset from the beginning of the source text to the first character in the key phrase.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based offset from the beginning of the source text to the last character in the key phrase.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a key noun phrase.'),
)

export type KeyPhrase = v.InferOutput<typeof KeyPhraseSchema>

export const ListOfKeyPhrasesSchema = v.array(KeyPhraseSchema)

export type ListOfKeyPhrases = v.InferOutput<typeof ListOfKeyPhrasesSchema>

export const BatchDetectKeyPhrasesItemResultSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The zero-based index of the document in the input list.')),
      ]),
      KeyPhrases: v.intersect([
        ListOfKeyPhrasesSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more <a>KeyPhrase</a> objects, one for each key phrase detected in the document.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  ),
)

export type BatchDetectKeyPhrasesItemResult = v.InferOutput<
  typeof BatchDetectKeyPhrasesItemResultSchema
>

export const ListOfDetectKeyPhrasesResultSchema = v.array(BatchDetectKeyPhrasesItemResultSchema)

export type ListOfDetectKeyPhrasesResult = v.InferOutput<typeof ListOfDetectKeyPhrasesResultSchema>

export const BatchDetectKeyPhrasesResponseSchema = v.object({
  ResultList: v.intersect([
    ListOfDetectKeyPhrasesResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      ),
    ),
  ]),
  ErrorList: v.intersect([
    BatchItemErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      ),
    ),
  ]),
})

export type BatchDetectKeyPhrasesResponse = v.InferOutput<
  typeof BatchDetectKeyPhrasesResponseSchema
>

export const BatchDetectKeyPhrasesRequestSchema = v.object({
  TextList: v.intersect([
    CustomerInputStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      ),
    ),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type BatchDetectKeyPhrasesRequest = v.InferOutput<typeof BatchDetectKeyPhrasesRequestSchema>

export const SentimentTypeSchema = v.picklist(['POSITIVE', 'NEGATIVE', 'NEUTRAL', 'MIXED'])

export type SentimentType = v.InferOutput<typeof SentimentTypeSchema>

export const SentimentScoreSchema = v.pipe(
  v.partial(
    v.object({
      Positive: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
          ),
        ),
      ]),
      Negative: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
          ),
        ),
      ]),
      Neutral: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
          ),
        ),
      ]),
      Mixed: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the level of confidence that Amazon Comprehend has in the accuracy of its detection of sentiments.',
  ),
)

export type SentimentScore = v.InferOutput<typeof SentimentScoreSchema>

export const BatchDetectSentimentItemResultSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The zero-based index of the document in the input list.')),
      ]),
      Sentiment: v.intersect([
        SentimentTypeSchema,
        v.pipe(v.any(), v.description('The sentiment detected in the document.')),
      ]),
      SentimentScore: v.intersect([
        SentimentScoreSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its sentiment detection.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  ),
)

export type BatchDetectSentimentItemResult = v.InferOutput<
  typeof BatchDetectSentimentItemResultSchema
>

export const ListOfDetectSentimentResultSchema = v.array(BatchDetectSentimentItemResultSchema)

export type ListOfDetectSentimentResult = v.InferOutput<typeof ListOfDetectSentimentResultSchema>

export const BatchDetectSentimentResponseSchema = v.object({
  ResultList: v.intersect([
    ListOfDetectSentimentResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      ),
    ),
  ]),
  ErrorList: v.intersect([
    BatchItemErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      ),
    ),
  ]),
})

export type BatchDetectSentimentResponse = v.InferOutput<typeof BatchDetectSentimentResponseSchema>

export const BatchDetectSentimentRequestSchema = v.object({
  TextList: v.intersect([
    CustomerInputStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB. ',
      ),
    ),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type BatchDetectSentimentRequest = v.InferOutput<typeof BatchDetectSentimentRequestSchema>

export const PartOfSpeechTagTypeSchema = v.picklist([
  'ADJ',
  'ADP',
  'ADV',
  'AUX',
  'CONJ',
  'CCONJ',
  'DET',
  'INTJ',
  'NOUN',
  'NUM',
  'O',
  'PART',
  'PRON',
  'PROPN',
  'PUNCT',
  'SCONJ',
  'SYM',
  'VERB',
])

export type PartOfSpeechTagType = v.InferOutput<typeof PartOfSpeechTagTypeSchema>

export const PartOfSpeechTagSchema = v.pipe(
  v.partial(
    v.object({
      Tag: v.intersect([
        PartOfSpeechTagTypeSchema,
        v.pipe(v.any(), v.description('Identifies the part of speech that the token represents.')),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The confidence that Amazon Comprehend has that the part of speech was correctly identified.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Identifies the part of speech represented by the token and gives the confidence that Amazon Comprehend has that the part of speech was correctly identified. For more information about the parts of speech that Amazon Comprehend can identify, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
  ),
)

export type PartOfSpeechTag = v.InferOutput<typeof PartOfSpeechTagSchema>

export const SyntaxTokenSchema = v.pipe(
  v.partial(
    v.object({
      TokenId: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('A unique identifier for a token.')),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The word that was recognized in the source text.')),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based offset from the beginning of the source text to the first character in the word.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based offset from the beginning of the source text to the last character in the word.',
          ),
        ),
      ]),
      PartOfSpeech: v.intersect([
        PartOfSpeechTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the part of speech label and the confidence level that Amazon Comprehend has that the part of speech was correctly identified. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a work in the input text that was recognized and assigned a part of speech. There is one syntax token record for each word in the source text.',
  ),
)

export type SyntaxToken = v.InferOutput<typeof SyntaxTokenSchema>

export const ListOfSyntaxTokensSchema = v.array(SyntaxTokenSchema)

export type ListOfSyntaxTokens = v.InferOutput<typeof ListOfSyntaxTokensSchema>

export const BatchDetectSyntaxItemResultSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The zero-based index of the document in the input list.')),
      ]),
      SyntaxTokens: v.intersect([
        ListOfSyntaxTokensSchema,
        v.pipe(
          v.any(),
          v.description(
            'The syntax tokens for the words in the document, one token for each word.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of calling the operation. The operation returns one object that is successfully processed by the operation.',
  ),
)

export type BatchDetectSyntaxItemResult = v.InferOutput<typeof BatchDetectSyntaxItemResultSchema>

export const ListOfDetectSyntaxResultSchema = v.array(BatchDetectSyntaxItemResultSchema)

export type ListOfDetectSyntaxResult = v.InferOutput<typeof ListOfDetectSyntaxResultSchema>

export const BatchDetectSyntaxResponseSchema = v.object({
  ResultList: v.intersect([
    ListOfDetectSyntaxResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      ),
    ),
  ]),
  ErrorList: v.intersect([
    BatchItemErrorListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      ),
    ),
  ]),
})

export type BatchDetectSyntaxResponse = v.InferOutput<typeof BatchDetectSyntaxResponseSchema>

export const SyntaxLanguageCodeSchema = v.picklist(['en', 'es', 'fr', 'de', 'it', 'pt'])

export type SyntaxLanguageCode = v.InferOutput<typeof SyntaxLanguageCodeSchema>

export const BatchDetectSyntaxRequestSchema = v.object({
  TextList: v.intersect([
    CustomerInputStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size for each document is 5 KB.',
      ),
    ),
  ]),
  LanguageCode: v.intersect([
    SyntaxLanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt"). All documents must be in the same language.',
      ),
    ),
  ]),
})

export type BatchDetectSyntaxRequest = v.InferOutput<typeof BatchDetectSyntaxRequestSchema>

export const ListOfDescriptiveMentionIndicesSchema = v.array(IntegerSchema)

export type ListOfDescriptiveMentionIndices = v.InferOutput<
  typeof ListOfDescriptiveMentionIndicesSchema
>

export const TargetedSentimentEntityTypeSchema = v.picklist([
  'PERSON',
  'LOCATION',
  'ORGANIZATION',
  'FACILITY',
  'BRAND',
  'COMMERCIAL_ITEM',
  'MOVIE',
  'MUSIC',
  'BOOK',
  'SOFTWARE',
  'GAME',
  'PERSONAL_TITLE',
  'EVENT',
  'DATE',
  'QUANTITY',
  'ATTRIBUTE',
  'OTHER',
])

export type TargetedSentimentEntityType = v.InferOutput<typeof TargetedSentimentEntityTypeSchema>

export const MentionSentimentSchema = v.pipe(
  v.partial(
    v.object({
      Sentiment: v.intersect([
        SentimentTypeSchema,
        v.pipe(v.any(), v.description('The sentiment of the mention. ')),
      ]),
      SentimentScore: SentimentScoreSchema,
    }),
  ),
  v.description(
    '<p>Contains the sentiment and sentiment score for one mention of an entity.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  ),
)

export type MentionSentiment = v.InferOutput<typeof MentionSentimentSchema>

export const TargetedSentimentMentionSchema = v.pipe(
  v.partial(
    v.object({
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'Model confidence that the entity is relevant. Value range is zero to one, where one is highest confidence.',
          ),
        ),
      ]),
      GroupScore: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The confidence that all the entities mentioned in the group relate to the same entity.',
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The text in the document that identifies the entity.')),
      ]),
      Type: v.intersect([
        TargetedSentimentEntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the entity. Amazon Comprehend supports a variety of <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-entities">entity types</a>.',
          ),
        ),
      ]),
      MentionSentiment: v.intersect([
        MentionSentimentSchema,
        v.pipe(
          v.any(),
          v.description('Contains the sentiment and sentiment score for the mention.'),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The offset into the document text where the mention begins.'),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The offset into the document text where the mention ends.')),
      ]),
    }),
  ),
  v.description(
    '<p>Information about one mention of an entity. The mention information includes the location of the mention in the text and the sentiment of the mention.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  ),
)

export type TargetedSentimentMention = v.InferOutput<typeof TargetedSentimentMentionSchema>

export const ListOfMentionsSchema = v.array(TargetedSentimentMentionSchema)

export type ListOfMentions = v.InferOutput<typeof ListOfMentionsSchema>

export const TargetedSentimentEntitySchema = v.pipe(
  v.partial(
    v.object({
      DescriptiveMentionIndex: v.intersect([
        ListOfDescriptiveMentionIndicesSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more index into the Mentions array that provides the best name for the entity group.',
          ),
        ),
      ]),
      Mentions: v.intersect([
        ListOfMentionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of mentions of the entity in the document. The array represents a co-reference group. See <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-values"> Co-reference group</a> for an example. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about one of the entities found by targeted sentiment analysis.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  ),
)

export type TargetedSentimentEntity = v.InferOutput<typeof TargetedSentimentEntitySchema>

export const ListOfTargetedSentimentEntitiesSchema = v.array(TargetedSentimentEntitySchema)

export type ListOfTargetedSentimentEntities = v.InferOutput<
  typeof ListOfTargetedSentimentEntitiesSchema
>

export const BatchDetectTargetedSentimentItemResultSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The zero-based index of this result in the input list.')),
      ]),
      Entities: v.intersect([
        ListOfTargetedSentimentEntitiesSchema,
        v.pipe(v.any(), v.description('An array of targeted sentiment entities.')),
      ]),
    }),
  ),
  v.description('Analysis results for one of the documents in the batch.'),
)

export type BatchDetectTargetedSentimentItemResult = v.InferOutput<
  typeof BatchDetectTargetedSentimentItemResultSchema
>

export const ListOfDetectTargetedSentimentResultSchema = v.array(
  BatchDetectTargetedSentimentItemResultSchema,
)

export type ListOfDetectTargetedSentimentResult = v.InferOutput<
  typeof ListOfDetectTargetedSentimentResultSchema
>

export const BatchDetectTargetedSentimentResponseSchema = v.object({
  ResultList: v.intersect([
    ListOfDetectTargetedSentimentResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      ),
    ),
  ]),
  ErrorList: v.intersect([
    BatchItemErrorListSchema,
    v.pipe(v.any(), v.description('List of errors that the operation can return.')),
  ]),
})

export type BatchDetectTargetedSentimentResponse = v.InferOutput<
  typeof BatchDetectTargetedSentimentResponseSchema
>

export const BatchDetectTargetedSentimentRequestSchema = v.object({
  TextList: v.intersect([
    CustomerInputStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      ),
    ),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. Currently, English is the only supported language.',
      ),
    ),
  ]),
})

export type BatchDetectTargetedSentimentRequest = v.InferOutput<
  typeof BatchDetectTargetedSentimentRequestSchema
>

export const DocumentClassSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the class.'))]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The confidence score that Amazon Comprehend has this class correctly attributed.',
          ),
        ),
      ]),
      Page: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Page number in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the class that categorizes the document being analyzed'),
)

export type DocumentClass = v.InferOutput<typeof DocumentClassSchema>

export const ListOfClassesSchema = v.array(DocumentClassSchema)

export type ListOfClasses = v.InferOutput<typeof ListOfClassesSchema>

export const DocumentLabelSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the label.'))]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The confidence score that Amazon Comprehend has this label correctly attributed.',
          ),
        ),
      ]),
      Page: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Page number where the label occurs. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies one of the label or labels that categorize the document being analyzed.',
  ),
)

export type DocumentLabel = v.InferOutput<typeof DocumentLabelSchema>

export const ListOfLabelsSchema = v.array(DocumentLabelSchema)

export type ListOfLabels = v.InferOutput<typeof ListOfLabelsSchema>

export const ExtractedCharactersListItemSchema = v.pipe(
  v.partial(
    v.object({
      Page: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('Page number.'))]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of characters extracted from each page.')),
      ]),
    }),
  ),
  v.description('Array of the number of characters extracted from each page.'),
)

export type ExtractedCharactersListItem = v.InferOutput<typeof ExtractedCharactersListItemSchema>

export const ListOfExtractedCharactersSchema = v.array(ExtractedCharactersListItemSchema)

export type ListOfExtractedCharacters = v.InferOutput<typeof ListOfExtractedCharactersSchema>

export const DocumentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Pages: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of pages in the document.')),
      ]),
      ExtractedCharacters: v.intersect([
        ListOfExtractedCharactersSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of pages in the document, with the number of characters extracted from each page.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the document, discovered during text extraction.'),
)

export type DocumentMetadata = v.InferOutput<typeof DocumentMetadataSchema>

export const DocumentTypeSchema = v.picklist([
  'NATIVE_PDF',
  'SCANNED_PDF',
  'MS_WORD',
  'IMAGE',
  'PLAIN_TEXT',
  'TEXTRACT_DETECT_DOCUMENT_TEXT_JSON',
  'TEXTRACT_ANALYZE_DOCUMENT_JSON',
])

export type DocumentType = v.InferOutput<typeof DocumentTypeSchema>

export const DocumentTypeListItemSchema = v.pipe(
  v.partial(
    v.object({
      Page: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('Page number.'))]),
      Type: v.intersect([DocumentTypeSchema, v.pipe(v.any(), v.description('Document type.'))]),
    }),
  ),
  v.description('Document type for each page in the document.'),
)

export type DocumentTypeListItem = v.InferOutput<typeof DocumentTypeListItemSchema>

export const ListOfDocumentTypeSchema = v.array(DocumentTypeListItemSchema)

export type ListOfDocumentType = v.InferOutput<typeof ListOfDocumentTypeSchema>

export const PageBasedErrorCodeSchema = v.picklist([
  'TEXTRACT_BAD_PAGE',
  'TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED',
  'PAGE_CHARACTERS_EXCEEDED',
  'PAGE_SIZE_EXCEEDED',
  'INTERNAL_SERVER_ERROR',
])

export type PageBasedErrorCode = v.InferOutput<typeof PageBasedErrorCodeSchema>

export const ErrorsListItemSchema = v.pipe(
  v.partial(
    v.object({
      Page: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Page number where the error occurred.')),
      ]),
      ErrorCode: v.intersect([
        PageBasedErrorCodeSchema,
        v.pipe(v.any(), v.description('Error code for the cause of the error.')),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Text message explaining the reason for the error.')),
      ]),
    }),
  ),
  v.description(
    '<p>Text extraction encountered one or more page-level errors in the input document.</p> <p>The <code>ErrorCode</code> contains one of the following values:</p> <ul> <li> <p>TEXTRACT_BAD_PAGE - Amazon Textract cannot read the page. For more information about page limits in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-document.html"> Page Quotas in Amazon Textract</a>.</p> </li> <li> <p>TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED - The number of requests exceeded your throughput limit. For more information about throughput quotas in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-quotas-explained.html"> Default quotas in Amazon Textract</a>.</p> </li> <li> <p>PAGE_CHARACTERS_EXCEEDED - Too many text characters on the page (10,000 characters maximum).</p> </li> <li> <p>PAGE_SIZE_EXCEEDED - The maximum page size is 10 MB.</p> </li> <li> <p>INTERNAL_SERVER_ERROR - The request encountered a service issue. Try the API request again.</p> </li> </ul>',
  ),
)

export type ErrorsListItem = v.InferOutput<typeof ErrorsListItemSchema>

export const ListOfErrorsSchema = v.array(ErrorsListItemSchema)

export type ListOfErrors = v.InferOutput<typeof ListOfErrorsSchema>

export const PageBasedWarningCodeSchema = v.picklist([
  'INFERENCING_PLAINTEXT_WITH_NATIVE_TRAINED_MODEL',
  'INFERENCING_NATIVE_DOCUMENT_WITH_PLAINTEXT_TRAINED_MODEL',
])

export type PageBasedWarningCode = v.InferOutput<typeof PageBasedWarningCodeSchema>

export const WarningsListItemSchema = v.pipe(
  v.partial(
    v.object({
      Page: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Page number in the input document.')),
      ]),
      WarnCode: v.intersect([
        PageBasedWarningCodeSchema,
        v.pipe(v.any(), v.description('The type of warning.')),
      ]),
      WarnMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Text message associated with the warning.')),
      ]),
    }),
  ),
  v.description(
    '<p>The system identified one of the following warnings while processing the input document:</p> <ul> <li> <p>The document to classify is plain text, but the classifier is a native model.</p> </li> <li> <p>The document to classify is semi-structured, but the classifier is a plain-text model.</p> </li> </ul>',
  ),
)

export type WarningsListItem = v.InferOutput<typeof WarningsListItemSchema>

export const ListOfWarningsSchema = v.array(WarningsListItemSchema)

export type ListOfWarnings = v.InferOutput<typeof ListOfWarningsSchema>

export const ClassifyDocumentResponseSchema = v.partial(
  v.object({
    Classes: v.intersect([
      ListOfClassesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The classes used by the document being analyzed. These are used for multi-class trained models. Individual classes are mutually exclusive and each document is expected to have only a single class assigned to it. For example, an animal can be a dog or a cat, but not both at the same time. ',
        ),
      ),
    ]),
    Labels: v.intersect([
      ListOfLabelsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The labels used the document being analyzed. These are used for multi-label trained models. Individual labels represent different categories that are related in some manner and are not mutually exclusive. For example, a movie can be just an action movie, or it can be an action movie, a science fiction movie, and a comedy, all at the same time. ',
        ),
      ),
    ]),
    DocumentMetadata: v.intersect([
      DocumentMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Extraction information about the document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        ),
      ),
    ]),
    DocumentType: v.intersect([
      ListOfDocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The document type for each page in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        ),
      ),
    ]),
    Errors: v.intersect([
      ListOfErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
        ),
      ),
    ]),
    Warnings: v.intersect([
      ListOfWarningsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Warnings detected while processing the input document. The response includes a warning if there is a mismatch between the input document type and the model type associated with the endpoint that you specified. The response can also include warnings for individual pages that have a mismatch. </p> <p>The field is empty if the system generated no warnings.</p>',
        ),
      ),
    ]),
  }),
)

export type ClassifyDocumentResponse = v.InferOutput<typeof ClassifyDocumentResponseSchema>

export const DocumentClassifierEndpointArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier-endpoint\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  ),
  v.maxCodePoints(256),
)

export type DocumentClassifierEndpointArn = v.InferOutput<
  typeof DocumentClassifierEndpointArnSchema
>

export const SemiStructuredDocumentBlobSchema = v.pipe(v.string(), v.minCodePoints(1))

export type SemiStructuredDocumentBlob = v.InferOutput<typeof SemiStructuredDocumentBlobSchema>

export const DocumentReadActionSchema = v.picklist([
  'TEXTRACT_DETECT_DOCUMENT_TEXT',
  'TEXTRACT_ANALYZE_DOCUMENT',
])

export type DocumentReadAction = v.InferOutput<typeof DocumentReadActionSchema>

export const DocumentReadModeSchema = v.picklist(['SERVICE_DEFAULT', 'FORCE_DOCUMENT_READ_ACTION'])

export type DocumentReadMode = v.InferOutput<typeof DocumentReadModeSchema>

export const DocumentReadFeatureTypesSchema = v.pipe(
  v.picklist(['TABLES', 'FORMS']),
  v.description(
    '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns additional information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns additional information about any forms that are detected in the input document. </p> </li> </ul>',
  ),
)

export type DocumentReadFeatureTypes = v.InferOutput<typeof DocumentReadFeatureTypesSchema>

export const ListOfDocumentReadFeatureTypesSchema = v.pipe(
  v.array(DocumentReadFeatureTypesSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type ListOfDocumentReadFeatureTypes = v.InferOutput<
  typeof ListOfDocumentReadFeatureTypesSchema
>

export const DocumentReaderConfigSchema = v.pipe(
  v.object({
    DocumentReadAction: v.intersect([
      DocumentReadActionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This field defines the Amazon Textract API operation that Amazon Comprehend uses to extract text from PDF files and image files. Enter one of the following values:</p> <ul> <li> <p> <code>TEXTRACT_DETECT_DOCUMENT_TEXT</code> - The Amazon Comprehend service uses the <code>DetectDocumentText</code> API operation. </p> </li> <li> <p> <code>TEXTRACT_ANALYZE_DOCUMENT</code> - The Amazon Comprehend service uses the <code>AnalyzeDocument</code> API operation. </p> </li> </ul>',
        ),
      ),
    ]),
    DocumentReadMode: v.optional(
      v.intersect([
        DocumentReadModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines the text extraction actions for PDF files. Enter one of the following values:</p> <ul> <li> <p> <code>SERVICE_DEFAULT</code> - use the Amazon Comprehend service defaults for PDF files.</p> </li> <li> <p> <code>FORCE_DOCUMENT_READ_ACTION</code> - Amazon Comprehend uses the Textract API specified by DocumentReadAction for all PDF files, including digital PDF files. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    FeatureTypes: v.optional(
      v.intersect([
        ListOfDocumentReadFeatureTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns information and the data from any forms that are detected in the input document. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Provides configuration parameters to override the default actions for extracting text from PDF documents and image files. </p> <p> By default, Amazon Comprehend performs the following actions to extract text from files, based on the input file type: </p> <ul> <li> <p> <b>Word files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Digital PDF files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Image files and scanned PDF files</b> - Amazon Comprehend uses the Amazon Textract <code>DetectDocumentText</code> API to extract the text. </p> </li> </ul> <p> <code>DocumentReaderConfig</code> does not apply to plain text files or Word files.</p> <p> For image files and PDF documents, you can override these default actions using the fields listed below. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-set-textract-options.html"> Setting text extraction options</a> in the Comprehend Developer Guide. </p>',
  ),
)

export type DocumentReaderConfig = v.InferOutput<typeof DocumentReaderConfigSchema>

export const ClassifyDocumentRequestSchema = v.object({
  Text: v.optional(
    v.intersect([
      CustomerInputStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The document text to be analyzed. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
        ),
      ),
    ]),
  ),
  EndpointArn: v.intersect([
    DocumentClassifierEndpointArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Number (ARN) of the endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      ),
    ),
  ]),
  Bytes: v.optional(
    v.intersect([
      SemiStructuredDocumentBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to classify documents, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
        ),
      ),
    ]),
  ),
  DocumentReaderConfig: v.optional(
    v.intersect([
      DocumentReaderConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
        ),
      ),
    ]),
  ),
})

export type ClassifyDocumentRequest = v.InferOutput<typeof ClassifyDocumentRequestSchema>

export const ResourceUnavailableExceptionSchema = v.any()

export type ResourceUnavailableException = v.InferOutput<typeof ResourceUnavailableExceptionSchema>

export const PiiEntityTypeSchema = v.picklist([
  'BANK_ACCOUNT_NUMBER',
  'BANK_ROUTING',
  'CREDIT_DEBIT_NUMBER',
  'CREDIT_DEBIT_CVV',
  'CREDIT_DEBIT_EXPIRY',
  'PIN',
  'EMAIL',
  'ADDRESS',
  'NAME',
  'PHONE',
  'SSN',
  'DATE_TIME',
  'PASSPORT_NUMBER',
  'DRIVER_ID',
  'URL',
  'AGE',
  'USERNAME',
  'PASSWORD',
  'AWS_ACCESS_KEY',
  'AWS_SECRET_KEY',
  'IP_ADDRESS',
  'MAC_ADDRESS',
  'ALL',
  'LICENSE_PLATE',
  'VEHICLE_IDENTIFICATION_NUMBER',
  'UK_NATIONAL_INSURANCE_NUMBER',
  'CA_SOCIAL_INSURANCE_NUMBER',
  'US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER',
  'UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER',
  'IN_PERMANENT_ACCOUNT_NUMBER',
  'IN_NREGA',
  'INTERNATIONAL_BANK_ACCOUNT_NUMBER',
  'SWIFT_CODE',
  'UK_NATIONAL_HEALTH_SERVICE_NUMBER',
  'CA_HEALTH_NUMBER',
  'IN_AADHAAR',
  'IN_VOTER_NUMBER',
])

export type PiiEntityType = v.InferOutput<typeof PiiEntityTypeSchema>

export const EntityLabelSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        PiiEntityTypeSchema,
        v.pipe(v.any(), v.description('The name of the label.')),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies one of the label or labels that categorize the personally identifiable information (PII) entity being analyzed.',
  ),
)

export type EntityLabel = v.InferOutput<typeof EntityLabelSchema>

export const ListOfEntityLabelsSchema = v.array(EntityLabelSchema)

export type ListOfEntityLabels = v.InferOutput<typeof ListOfEntityLabelsSchema>

export const ContainsPiiEntitiesResponseSchema = v.partial(
  v.object({
    Labels: v.intersect([
      ListOfEntityLabelsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The labels used in the document being analyzed. Individual labels represent personally identifiable information (PII) entity types.',
        ),
      ),
    ]),
  }),
)

export type ContainsPiiEntitiesResponse = v.InferOutput<typeof ContainsPiiEntitiesResponseSchema>

export const ContainsPiiEntitiesRequestSchema = v.object({
  Text: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A UTF-8 text string. The maximum string size is 100 KB.')),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. Currently, English is the only valid language.',
      ),
    ),
  ]),
})

export type ContainsPiiEntitiesRequest = v.InferOutput<typeof ContainsPiiEntitiesRequestSchema>

export const ComprehendDatasetArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\/[a-zA-Z0-9](-*[a-zA-Z0-9])*\/dataset\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  ),
  v.maxCodePoints(256),
)

export type ComprehendDatasetArn = v.InferOutput<typeof ComprehendDatasetArnSchema>

export const CreateDatasetResponseSchema = v.partial(
  v.object({
    DatasetArn: v.intersect([
      ComprehendDatasetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset.')),
    ]),
  }),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const ComprehendFlywheelArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  ),
  v.maxCodePoints(256),
)

export type ComprehendFlywheelArn = v.InferOutput<typeof ComprehendFlywheelArnSchema>

export const ComprehendArnNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/),
  v.maxCodePoints(63),
)

export type ComprehendArnName = v.InferOutput<typeof ComprehendArnNameSchema>

export const DatasetTypeSchema = v.picklist(['TRAIN', 'TEST'])

export type DatasetType = v.InferOutput<typeof DatasetTypeSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/),
  v.maxCodePoints(2048),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const AttributeNamesListItemSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type AttributeNamesListItem = v.InferOutput<typeof AttributeNamesListItemSchema>

export const AttributeNamesListSchema = v.array(AttributeNamesListItemSchema)

export type AttributeNamesList = v.InferOutput<typeof AttributeNamesListSchema>

export const S3UriSchema = v.pipe(
  v.string(),
  v.regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/),
  v.maxCodePoints(1024),
)

export type S3Uri = v.InferOutput<typeof S3UriSchema>

export const AugmentedManifestsDocumentTypeFormatSchema = v.picklist([
  'PLAIN_TEXT_DOCUMENT',
  'SEMI_STRUCTURED_DOCUMENT',
])

export type AugmentedManifestsDocumentTypeFormat = v.InferOutput<
  typeof AugmentedManifestsDocumentTypeFormatSchema
>

export const DatasetAugmentedManifestsListItemSchema = v.pipe(
  v.object({
    AttributeNames: v.intersect([
      AttributeNamesListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
        ),
      ),
    ]),
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(v.any(), v.description('The Amazon S3 location of the augmented manifest file.')),
    ]),
    AnnotationDataS3Uri: v.optional(
      v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
          ),
        ),
      ]),
    ),
    SourceDocumentsS3Uri: v.optional(
      v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
          ),
        ),
      ]),
    ),
    DocumentType: v.optional(
      v.intersect([
        AugmentedManifestsDocumentTypeFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of augmented manifest. If you don't specify, the default is PlainTextDocument. </p> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  ),
)

export type DatasetAugmentedManifestsListItem = v.InferOutput<
  typeof DatasetAugmentedManifestsListItemSchema
>

export const DatasetAugmentedManifestsListSchema = v.array(DatasetAugmentedManifestsListItemSchema)

export type DatasetAugmentedManifestsList = v.InferOutput<
  typeof DatasetAugmentedManifestsListSchema
>

export const DatasetDataFormatSchema = v.picklist(['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'])

export type DatasetDataFormat = v.InferOutput<typeof DatasetDataFormatSchema>

export const LabelDelimiterSchema = v.pipe(
  v.string(),
  v.regex(/^[ ~!@#$%^*\-_+=|\\:;\t>?\/]$/),
  v.codePoints(1),
)

export type LabelDelimiter = v.InferOutput<typeof LabelDelimiterSchema>

export const DatasetDocumentClassifierInputDataConfigSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
        ),
      ),
    ]),
    LabelDelimiter: v.optional(
      v.intersect([
        LabelDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Describes the dataset input data configuration for a document classifier model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  ),
)

export type DatasetDocumentClassifierInputDataConfig = v.InferOutput<
  typeof DatasetDocumentClassifierInputDataConfigSchema
>

export const DatasetEntityRecognizerAnnotationsSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
        ),
      ),
    ]),
  }),
  v.description('Describes the annotations associated with a entity recognizer.'),
)

export type DatasetEntityRecognizerAnnotations = v.InferOutput<
  typeof DatasetEntityRecognizerAnnotationsSchema
>

export const InputFormatSchema = v.picklist(['ONE_DOC_PER_FILE', 'ONE_DOC_PER_LINE'])

export type InputFormat = v.InferOutput<typeof InputFormatSchema>

export const DatasetEntityRecognizerDocumentsSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the Amazon S3 location where the documents for the dataset are located. ',
        ),
      ),
    ]),
    InputFormat: v.optional(
      v.intersect([
        InputFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes the documents submitted with a dataset for an entity recognizer model.'),
)

export type DatasetEntityRecognizerDocuments = v.InferOutput<
  typeof DatasetEntityRecognizerDocumentsSchema
>

export const DatasetEntityRecognizerEntityListSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the Amazon S3 location where the entity list is located.'),
      ),
    ]),
  }),
  v.description(
    '<p>Describes the dataset entity list for an entity recognizer model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-training-data-cer.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  ),
)

export type DatasetEntityRecognizerEntityList = v.InferOutput<
  typeof DatasetEntityRecognizerEntityListSchema
>

export const DatasetEntityRecognizerInputDataConfigSchema = v.pipe(
  v.object({
    Annotations: v.optional(
      v.intersect([
        DatasetEntityRecognizerAnnotationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 location of the annotation documents for your custom entity recognizer.',
          ),
        ),
      ]),
    ),
    Documents: v.intersect([
      DatasetEntityRecognizerDocumentsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The format and location of the training documents for your custom entity recognizer.',
        ),
      ),
    ]),
    EntityList: v.optional(
      v.intersect([
        DatasetEntityRecognizerEntityListSchema,
        v.pipe(
          v.any(),
          v.description('The S3 location of the entity list for your custom entity recognizer.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the format and location of the input data. You must provide either the <code>Annotations</code> parameter or the <code>EntityList</code> parameter.',
  ),
)

export type DatasetEntityRecognizerInputDataConfig = v.InferOutput<
  typeof DatasetEntityRecognizerInputDataConfigSchema
>

export const DatasetInputDataConfigSchema = v.pipe(
  v.partial(
    v.object({
      AugmentedManifests: v.intersect([
        DatasetAugmentedManifestsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth. ',
          ),
        ),
      ]),
      DataFormat: v.intersect([
        DatasetDataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <code>COMPREHEND_CSV</code>: The data format is a two-column CSV file, where the first column contains labels and the second column contains documents.</p> <p> <code>AUGMENTED_MANIFEST</code>: The data format </p>',
          ),
        ),
      ]),
      DocumentClassifierInputDataConfig: v.intersect([
        DatasetDocumentClassifierInputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The input properties for training a document classifier model. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
          ),
        ),
      ]),
      EntityRecognizerInputDataConfig: v.intersect([
        DatasetEntityRecognizerInputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description('The input properties for training an entity recognizer model.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the format and location of the input data for the dataset.'),
)

export type DatasetInputDataConfig = v.InferOutput<typeof DatasetInputDataConfigSchema>

export const ClientRequestTokenStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientRequestTokenString = v.InferOutput<typeof ClientRequestTokenStringSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The initial part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the key portion of the pair, with multiple possible values such as “sales,” “legal,” and “administration.” ',
        ),
      ),
    ]),
    Value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The second part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the initial (key) portion of the pair, with a value of “sales” to indicate the sales department. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with the key-value pair ‘Department’:’Sales’ might be added to a resource to indicate its use by a particular department. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateDatasetRequestSchema = v.object({
  FlywheelArn: v.intersect([
    ComprehendFlywheelArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Number (ARN) of the flywheel of the flywheel to receive the data.',
      ),
    ),
  ]),
  DatasetName: v.intersect([
    ComprehendArnNameSchema,
    v.pipe(v.any(), v.description('Name of the dataset.')),
  ]),
  DatasetType: v.optional(
    v.intersect([
      DatasetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The dataset type. You can specify that the data in a dataset is for training the model or for testing the model.',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('Description of the dataset.'))]),
  ),
  InputDataConfig: v.intersect([
    DatasetInputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'Information about the input data configuration. The type of input data varies based on the format of the input and whether the data is for a classifier model or an entity recognition model.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('Tags for the dataset.'))]),
  ),
})

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ResourceLimitExceededExceptionSchema = v.any()

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DocumentClassifierArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  ),
  v.maxCodePoints(256),
)

export type DocumentClassifierArn = v.InferOutput<typeof DocumentClassifierArnSchema>

export const CreateDocumentClassifierResponseSchema = v.partial(
  v.object({
    DocumentClassifierArn: v.intersect([
      DocumentClassifierArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) that identifies the document classifier.'),
      ),
    ]),
  }),
)

export type CreateDocumentClassifierResponse = v.InferOutput<
  typeof CreateDocumentClassifierResponseSchema
>

export const VersionNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/),
  v.maxCodePoints(63),
)

export type VersionName = v.InferOutput<typeof VersionNameSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const DocumentClassifierDataFormatSchema = v.picklist([
  'COMPREHEND_CSV',
  'AUGMENTED_MANIFEST',
])

export type DocumentClassifierDataFormat = v.InferOutput<typeof DocumentClassifierDataFormatSchema>

export const SplitSchema = v.picklist(['TRAIN', 'TEST'])

export type Split = v.InferOutput<typeof SplitSchema>

export const AugmentedManifestsListItemSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(v.any(), v.description('The Amazon S3 location of the augmented manifest file.')),
    ]),
    Split: v.optional(
      v.intersect([
        SplitSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The purpose of the data you've provided in the augmented manifest. You can either train or test this data. If you don't specify, the default is train.</p> <p>TRAIN - all of the documents in the manifest will be used for training. If no test documents are provided, Amazon Comprehend will automatically reserve a portion of the training documents for testing.</p> <p> TEST - all of the documents in the manifest will be used for testing.</p>",
          ),
        ),
      ]),
    ),
    AttributeNames: v.intersect([
      AttributeNamesListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
        ),
      ),
    ]),
    AnnotationDataS3Uri: v.optional(
      v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
          ),
        ),
      ]),
    ),
    SourceDocumentsS3Uri: v.optional(
      v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
          ),
        ),
      ]),
    ),
    DocumentType: v.optional(
      v.intersect([
        AugmentedManifestsDocumentTypeFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of augmented manifest. PlainTextDocument or SemiStructuredDocument. If you don't specify, the default is PlainTextDocument. </p> <ul> <li> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p> </li> <li> <p> <code>SEMI_STRUCTURED_DOCUMENT</code> A document type with positional and structural context, like a PDF. For training with Amazon Comprehend, only PDFs are supported. For inference, Amazon Comprehend support PDFs, DOCX and TXT.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  ),
)

export type AugmentedManifestsListItem = v.InferOutput<typeof AugmentedManifestsListItemSchema>

export const DocumentClassifierAugmentedManifestsListSchema = v.array(
  AugmentedManifestsListItemSchema,
)

export type DocumentClassifierAugmentedManifestsList = v.InferOutput<
  typeof DocumentClassifierAugmentedManifestsListSchema
>

export const DocumentClassifierDocumentTypeFormatSchema = v.picklist([
  'PLAIN_TEXT_DOCUMENT',
  'SEMI_STRUCTURED_DOCUMENT',
])

export type DocumentClassifierDocumentTypeFormat = v.InferOutput<
  typeof DocumentClassifierDocumentTypeFormatSchema
>

export const DocumentClassifierDocumentsSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          'The S3 URI location of the training documents specified in the S3Uri CSV file.',
        ),
      ),
    ]),
    TestS3Uri: v.optional(
      v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 URI location of the test documents included in the TestS3Uri CSV file. This field is not required if you do not specify a test CSV file.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The location of the training documents. This parameter is required in a request to create a native classifier model.',
  ),
)

export type DocumentClassifierDocuments = v.InferOutput<typeof DocumentClassifierDocumentsSchema>

export const DocumentClassifierInputDataConfigSchema = v.pipe(
  v.partial(
    v.object({
      DataFormat: v.intersect([
        DocumentClassifierDataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A two-column CSV file, where labels are provided in the first column, and documents are provided in the second. If you use this value, you must provide the <code>S3Uri</code> parameter in your request.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its associated labels. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
          ),
        ),
      ]),
      S3Uri: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
          ),
        ),
      ]),
      TestS3Uri: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'This specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling. ',
          ),
        ),
      ]),
      LabelDelimiter: v.intersect([
        LabelDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
          ),
        ),
      ]),
      AugmentedManifests: v.intersect([
        DocumentClassifierAugmentedManifestsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
          ),
        ),
      ]),
      DocumentType: v.intersect([
        DocumentClassifierDocumentTypeFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of input documents for training the model. Provide plain-text documents to create a plain-text model, and provide semi-structured documents to create a native model.',
          ),
        ),
      ]),
      Documents: v.intersect([
        DocumentClassifierDocumentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 location of the training documents. This parameter is required in a request to create a native classifier model.',
          ),
        ),
      ]),
      DocumentReaderConfig: DocumentReaderConfigSchema,
    }),
  ),
  v.description(
    '<p>The input properties for training a document classifier. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  ),
)

export type DocumentClassifierInputDataConfig = v.InferOutput<
  typeof DocumentClassifierInputDataConfigSchema
>

export const KmsKeyIdSchema = v.pipe(v.string(), v.regex(/^\p{ASCII}+$/u), v.maxCodePoints(2048))

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const DocumentClassifierOutputDataConfigSchema = v.pipe(
  v.partial(
    v.object({
      S3Uri: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When you use the <code>OutputDataConfig</code> object while creating a custom classifier, you specify the Amazon S3 location where you want to write the confusion matrix and other output files. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of this output file.</p> <p>When the custom classifier job is finished, the service creates the output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the confusion matrix.</p>',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      FlywheelStatsS3Prefix: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provide the location for output data from a custom classifier job. This field is mandatory if you are training a native classifier model.',
  ),
)

export type DocumentClassifierOutputDataConfig = v.InferOutput<
  typeof DocumentClassifierOutputDataConfigSchema
>

export const SecurityGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/[-0-9a-zA-Z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.array(SecurityGroupIdSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const SubnetIdSchema = v.pipe(
  v.string(),
  v.regex(/[-0-9a-zA-Z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetsSchema = v.pipe(v.array(SubnetIdSchema), v.minLength(1), v.maxLength(16))

export type Subnets = v.InferOutput<typeof SubnetsSchema>

export const VpcConfigSchema = v.pipe(
  v.object({
    SecurityGroupIds: v.intersect([
      SecurityGroupIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID number for a security group on an instance of your private VPC. Security groups on your VPC function serve as a virtual firewall to control inbound and outbound traffic and provides security for the resources that you’ll be accessing on the VPC. This ID number is preceded by "sg-", for instance: "sg-03b388029b0a285ea". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for your VPC</a>. ',
        ),
      ),
    ]),
    Subnets: v.intersect([
      SubnetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for each subnet being used in your private VPC. This subnet is a subset of the a range of IPv4 addresses used by the VPC and is specific to a given availability zone in the VPC’s Region. This ID number is preceded by "subnet-", for instance: "subnet-04ccf456919e69055". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">VPCs and Subnets</a>. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for the job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
  ),
)

export type VpcConfig = v.InferOutput<typeof VpcConfigSchema>

export const DocumentClassifierModeSchema = v.picklist(['MULTI_CLASS', 'MULTI_LABEL'])

export type DocumentClassifierMode = v.InferOutput<typeof DocumentClassifierModeSchema>

export const PolicySchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(20000),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const CreateDocumentClassifierRequestSchema = v.object({
  DocumentClassifierName: v.intersect([
    ComprehendArnNameSchema,
    v.pipe(v.any(), v.description('The name of the document classifier.')),
  ]),
  VersionName: v.optional(
    v.intersect([
      VersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version name given to the newly created classifier. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the Amazon Web Services account/Amazon Web Services Region.',
        ),
      ),
    ]),
  ),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the document classifier. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        ),
      ),
    ]),
  ),
  InputDataConfig: v.intersect([
    DocumentClassifierInputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.optional(
    v.intersect([
      DocumentClassifierOutputDataConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the location for the output files from a custom classifier job. This parameter is required for a request that creates a native classifier model.',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  Mode: v.optional(
    v.intersect([
      DocumentClassifierModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the mode in which the classifier will be trained. The classifier can be trained in multi-class mode, which identifies one and only one class for each document, or multi-label mode, which identifies one or more labels for each document. In multi-label mode, multiple labels for an individual document are separated by a delimiter. The default delimiter between labels is a pipe (|).',
        ),
      ),
    ]),
  ),
  ModelKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ModelPolicy: v.optional(
    v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The resource-based policy to attach to your custom document classifier model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your policy as a JSON body that you enter as a UTF-8 encoded string without line breaks. To provide valid JSON, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
        ),
      ),
    ]),
  ),
})

export type CreateDocumentClassifierRequest = v.InferOutput<
  typeof CreateDocumentClassifierRequestSchema
>

export const KmsKeyValidationExceptionSchema = v.any()

export type KmsKeyValidationException = v.InferOutput<typeof KmsKeyValidationExceptionSchema>

export const ComprehendEndpointArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier-endpoint|entity-recognizer-endpoint)\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  ),
  v.maxCodePoints(256),
)

export type ComprehendEndpointArn = v.InferOutput<typeof ComprehendEndpointArnSchema>

export const ComprehendModelArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  ),
  v.maxCodePoints(256),
)

export type ComprehendModelArn = v.InferOutput<typeof ComprehendModelArnSchema>

export const CreateEndpointResponseSchema = v.partial(
  v.object({
    EndpointArn: v.intersect([
      ComprehendEndpointArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Number (ARN) of the endpoint being created.'),
      ),
    ]),
    ModelArn: v.intersect([
      ComprehendModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
        ),
      ),
    ]),
  }),
)

export type CreateEndpointResponse = v.InferOutput<typeof CreateEndpointResponseSchema>

export const ComprehendEndpointNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/),
  v.maxCodePoints(40),
)

export type ComprehendEndpointName = v.InferOutput<typeof ComprehendEndpointNameSchema>

export const InferenceUnitsIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type InferenceUnitsInteger = v.InferOutput<typeof InferenceUnitsIntegerSchema>

export const CreateEndpointRequestSchema = v.object({
  EndpointName: v.intersect([
    ComprehendEndpointNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'This is the descriptive suffix that becomes part of the <code>EndpointArn</code> used for all subsequent requests to this resource. ',
      ),
    ),
  ]),
  ModelArn: v.optional(
    v.intersect([
      ComprehendModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Number (ARN) of the model to which the endpoint will be attached.',
        ),
      ),
    ]),
  ),
  DesiredInferenceUnits: v.intersect([
    InferenceUnitsIntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An idempotency token provided by the customer. If this token matches a previous endpoint creation request, Amazon Comprehend will not return a <code>ResourceInUseException</code>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the endpoint. A tag is a key-value pair that adds metadata to the endpoint. For example, a tag with "Sales" as the key might be added to an endpoint to indicate its use by the sales department. ',
        ),
      ),
    ]),
  ),
  DataAccessRoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
        ),
      ),
    ]),
  ),
  FlywheelArn: v.optional(
    v.intersect([
      ComprehendFlywheelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Number (ARN) of the flywheel to which the endpoint will be attached.',
        ),
      ),
    ]),
  ),
})

export type CreateEndpointRequest = v.InferOutput<typeof CreateEndpointRequestSchema>

export const EntityRecognizerArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  ),
  v.maxCodePoints(256),
)

export type EntityRecognizerArn = v.InferOutput<typeof EntityRecognizerArnSchema>

export const CreateEntityRecognizerResponseSchema = v.partial(
  v.object({
    EntityRecognizerArn: v.intersect([
      EntityRecognizerArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) that identifies the entity recognizer.'),
      ),
    ]),
  }),
)

export type CreateEntityRecognizerResponse = v.InferOutput<
  typeof CreateEntityRecognizerResponseSchema
>

export const EntityRecognizerDataFormatSchema = v.picklist(['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'])

export type EntityRecognizerDataFormat = v.InferOutput<typeof EntityRecognizerDataFormatSchema>

export const EntityTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^(?![^\n\r\t,]*\\n|\\r|\\t)[^\n\r\t,]+$/),
  v.maxCodePoints(64),
)

export type EntityTypeName = v.InferOutput<typeof EntityTypeNameSchema>

export const EntityTypesListItemSchema = v.pipe(
  v.object({
    Type: v.intersect([
      EntityTypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.</p> <p>Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break, \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma).</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.',
  ),
)

export type EntityTypesListItem = v.InferOutput<typeof EntityTypesListItemSchema>

export const EntityTypesListSchema = v.array(EntityTypesListItemSchema)

export type EntityTypesList = v.InferOutput<typeof EntityTypesListSchema>

export const EntityRecognizerDocumentsSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
        ),
      ),
    ]),
    TestS3Uri: v.optional(
      v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the Amazon S3 location where the test documents for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling.',
          ),
        ),
      ]),
    ),
    InputFormat: v.optional(
      v.intersect([
        InputFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes the training documents submitted with an entity recognizer.'),
)

export type EntityRecognizerDocuments = v.InferOutput<typeof EntityRecognizerDocumentsSchema>

export const EntityRecognizerAnnotationsSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the Amazon S3 location where the annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
        ),
      ),
    ]),
    TestS3Uri: v.optional(
      v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes the annotations associated with a entity recognizer.'),
)

export type EntityRecognizerAnnotations = v.InferOutput<typeof EntityRecognizerAnnotationsSchema>

export const EntityRecognizerEntityListSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon S3 location where the entity list is located. The URI must be in the same Region as the API endpoint that you are calling.',
        ),
      ),
    ]),
  }),
  v.description('Describes the entity list submitted with an entity recognizer.'),
)

export type EntityRecognizerEntityList = v.InferOutput<typeof EntityRecognizerEntityListSchema>

export const EntityRecognizerAugmentedManifestsListSchema = v.array(
  AugmentedManifestsListItemSchema,
)

export type EntityRecognizerAugmentedManifestsList = v.InferOutput<
  typeof EntityRecognizerAugmentedManifestsListSchema
>

export const EntityRecognizerInputDataConfigSchema = v.pipe(
  v.object({
    DataFormat: v.optional(
      v.intersect([
        EntityRecognizerDataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A CSV file that supplements your training documents. The CSV file contains information about the custom entities that your trained model will detect. The required format of the file depends on whether you are providing annotations or an entity list.</p> <p>If you use this value, you must provide your CSV file by using either the <code>Annotations</code> or <code>EntityList</code> parameters. You must provide your training documents by using the <code>Documents</code> parameter.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its labels. Each label annotates a named entity in the training document. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
          ),
        ),
      ]),
    ),
    EntityTypes: v.intersect([
      EntityTypesListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The entity types in the labeled training data that Amazon Comprehend uses to train the custom entity recognizer. Any entity types that you don't specify are ignored.</p> <p>A maximum of 25 entity types can be used at one time to train an entity recognizer. Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break), \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma). </p>",
        ),
      ),
    ]),
    Documents: v.optional(
      v.intersect([
        EntityRecognizerDocumentsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The S3 location of the folder that contains the training documents for your custom entity recognizer.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
          ),
        ),
      ]),
    ),
    Annotations: v.optional(
      v.intersect([
        EntityRecognizerAnnotationsSchema,
        v.pipe(
          v.any(),
          v.description('The S3 location of the CSV file that annotates your training documents.'),
        ),
      ]),
    ),
    EntityList: v.optional(
      v.intersect([
        EntityRecognizerEntityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 location of the CSV file that has the entity list for your custom entity recognizer.',
          ),
        ),
      ]),
    ),
    AugmentedManifests: v.optional(
      v.intersect([
        EntityRecognizerAugmentedManifestsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the format and location of the input data.'),
)

export type EntityRecognizerInputDataConfig = v.InferOutput<
  typeof EntityRecognizerInputDataConfigSchema
>

export const CreateEntityRecognizerRequestSchema = v.object({
  RecognizerName: v.intersect([
    ComprehendArnNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name given to the newly created recognizer. Recognizer names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The name must be unique in the account/Region.',
      ),
    ),
  ]),
  VersionName: v.optional(
    v.intersect([
      VersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version name given to the newly created recognizer. Version names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same recognizer name in the account/Region.',
        ),
      ),
    ]),
  ),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the entity recognizer. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        ),
      ),
    ]),
  ),
  InputDataConfig: v.intersect([
    EntityRecognizerInputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the format and location of the input data. The S3 bucket containing the input data must be located in the same Region as the entity recognizer being created. ',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' You can specify any of the following languages: English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), German ("de"), or Portuguese ("pt"). If you plan to use this entity recognizer with PDF, Word, or image input files, you must specify English as the language. All training documents must be in the same language.',
      ),
    ),
  ]),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  ModelKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ModelPolicy: v.optional(
    v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The JSON resource-based policy to attach to your custom entity recognizer model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
        ),
      ),
    ]),
  ),
})

export type CreateEntityRecognizerRequest = v.InferOutput<
  typeof CreateEntityRecognizerRequestSchema
>

export const CreateFlywheelResponseSchema = v.partial(
  v.object({
    FlywheelArn: v.intersect([
      ComprehendFlywheelArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel.')),
    ]),
    ActiveModelArn: v.intersect([
      ComprehendModelArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Number (ARN) of the active model version.'),
      ),
    ]),
  }),
)

export type CreateFlywheelResponse = v.InferOutput<typeof CreateFlywheelResponseSchema>

export const LabelListItemSchema = v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.maxCodePoints(5000))

export type LabelListItem = v.InferOutput<typeof LabelListItemSchema>

export const LabelsListSchema = v.pipe(v.array(LabelListItemSchema), v.maxLength(1000))

export type LabelsList = v.InferOutput<typeof LabelsListSchema>

export const DocumentClassificationConfigSchema = v.pipe(
  v.object({
    Mode: v.intersect([
      DocumentClassifierModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Classification mode indicates whether the documents are <code>MULTI_CLASS</code> or <code>MULTI_LABEL</code>.',
        ),
      ),
    ]),
    Labels: v.optional(
      v.intersect([
        LabelsListSchema,
        v.pipe(
          v.any(),
          v.description('One or more labels to associate with the custom classifier.'),
        ),
      ]),
    ),
  }),
  v.description('Configuration required for a custom classification model.'),
)

export type DocumentClassificationConfig = v.InferOutput<typeof DocumentClassificationConfigSchema>

export const EntityRecognitionConfigSchema = v.pipe(
  v.object({
    EntityTypes: v.intersect([
      EntityTypesListSchema,
      v.pipe(
        v.any(),
        v.description('Up to 25 entity types that the model is trained to recognize.'),
      ),
    ]),
  }),
  v.description('Configuration required for an entity recognition model.'),
)

export type EntityRecognitionConfig = v.InferOutput<typeof EntityRecognitionConfigSchema>

export const TaskConfigSchema = v.pipe(
  v.object({
    LanguageCode: v.intersect([
      LanguageCodeSchema,
      v.pipe(v.any(), v.description('Language code for the language that the model supports.')),
    ]),
    DocumentClassificationConfig: v.optional(
      v.intersect([
        DocumentClassificationConfigSchema,
        v.pipe(v.any(), v.description('Configuration required for a classification model.')),
      ]),
    ),
    EntityRecognitionConfig: v.optional(
      v.intersect([
        EntityRecognitionConfigSchema,
        v.pipe(v.any(), v.description('Configuration required for an entity recognition model.')),
      ]),
    ),
  }),
  v.description('Configuration about the custom classifier associated with the flywheel.'),
)

export type TaskConfig = v.InferOutput<typeof TaskConfigSchema>

export const ModelTypeSchema = v.picklist(['DOCUMENT_CLASSIFIER', 'ENTITY_RECOGNIZER'])

export type ModelType = v.InferOutput<typeof ModelTypeSchema>

export const FlywheelS3UriSchema = v.pipe(
  v.string(),
  v.regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/),
  v.maxCodePoints(512),
)

export type FlywheelS3Uri = v.InferOutput<typeof FlywheelS3UriSchema>

export const DataSecurityConfigSchema = v.pipe(
  v.partial(
    v.object({
      ModelKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description('ID for the KMS key that Amazon Comprehend uses to encrypt the volume.'),
        ),
      ]),
      DataLakeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'ID for the KMS key that Amazon Comprehend uses to encrypt the data in the data lake.',
          ),
        ),
      ]),
      VpcConfig: VpcConfigSchema,
    }),
  ),
  v.description('Data security configuration.'),
)

export type DataSecurityConfig = v.InferOutput<typeof DataSecurityConfigSchema>

export const CreateFlywheelRequestSchema = v.object({
  FlywheelName: v.intersect([
    ComprehendArnNameSchema,
    v.pipe(v.any(), v.description('Name for the flywheel.')),
  ]),
  ActiveModelArn: v.optional(
    v.intersect([
      ComprehendModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'To associate an existing model with the flywheel, specify the Amazon Resource Number (ARN) of the model version.',
        ),
      ),
    ]),
  ),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend the permissions required to access the flywheel data in the data lake.',
      ),
    ),
  ]),
  TaskConfig: v.optional(
    v.intersect([
      TaskConfigSchema,
      v.pipe(
        v.any(),
        v.description('Configuration about the custom classifier associated with the flywheel.'),
      ),
    ]),
  ),
  ModelType: v.optional(
    v.intersect([ModelTypeSchema, v.pipe(v.any(), v.description('The model type.'))]),
  ),
  DataLakeS3Uri: v.intersect([
    FlywheelS3UriSchema,
    v.pipe(
      v.any(),
      v.description(
        'Enter the S3 location for the data lake. You can specify a new S3 bucket or a new folder of an existing S3 bucket. The flywheel creates the data lake at this location.',
      ),
    ),
  ]),
  DataSecurityConfig: v.optional(
    v.intersect([
      DataSecurityConfigSchema,
      v.pipe(v.any(), v.description('Data security configurations.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to associate with this flywheel.')),
    ]),
  ),
})

export type CreateFlywheelRequest = v.InferOutput<typeof CreateFlywheelRequestSchema>

export const DeleteDocumentClassifierResponseSchema = v.partial(v.object({}))

export type DeleteDocumentClassifierResponse = v.InferOutput<
  typeof DeleteDocumentClassifierResponseSchema
>

export const DeleteDocumentClassifierRequestSchema = v.object({
  DocumentClassifierArn: v.intersect([
    DocumentClassifierArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) that identifies the document classifier. '),
    ),
  ]),
})

export type DeleteDocumentClassifierRequest = v.InferOutput<
  typeof DeleteDocumentClassifierRequestSchema
>

export const DeleteEndpointResponseSchema = v.partial(v.object({}))

export type DeleteEndpointResponse = v.InferOutput<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointRequestSchema = v.object({
  EndpointArn: v.intersect([
    ComprehendEndpointArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Number (ARN) of the endpoint being deleted.'),
    ),
  ]),
})

export type DeleteEndpointRequest = v.InferOutput<typeof DeleteEndpointRequestSchema>

export const DeleteEntityRecognizerResponseSchema = v.partial(v.object({}))

export type DeleteEntityRecognizerResponse = v.InferOutput<
  typeof DeleteEntityRecognizerResponseSchema
>

export const DeleteEntityRecognizerRequestSchema = v.object({
  EntityRecognizerArn: v.intersect([
    EntityRecognizerArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) that identifies the entity recognizer.'),
    ),
  ]),
})

export type DeleteEntityRecognizerRequest = v.InferOutput<
  typeof DeleteEntityRecognizerRequestSchema
>

export const DeleteFlywheelResponseSchema = v.partial(v.object({}))

export type DeleteFlywheelResponse = v.InferOutput<typeof DeleteFlywheelResponseSchema>

export const DeleteFlywheelRequestSchema = v.object({
  FlywheelArn: v.intersect([
    ComprehendFlywheelArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel to delete.')),
  ]),
})

export type DeleteFlywheelRequest = v.InferOutput<typeof DeleteFlywheelRequestSchema>

export const DeleteResourcePolicyResponseSchema = v.partial(v.object({}))

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const PolicyRevisionIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Fa-f]+/),
  v.maxCodePoints(64),
)

export type PolicyRevisionId = v.InferOutput<typeof PolicyRevisionIdSchema>

export const DeleteResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ComprehendModelArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the custom model version that has the policy to delete.',
      ),
    ),
  ]),
  PolicyRevisionId: v.optional(
    v.intersect([
      PolicyRevisionIdSchema,
      v.pipe(v.any(), v.description('The revision ID of the policy to delete.')),
    ]),
  ),
})

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DatasetStatusSchema = v.picklist(['CREATING', 'COMPLETED', 'FAILED'])

export type DatasetStatus = v.InferOutput<typeof DatasetStatusSchema>

export const AnyLengthStringSchema = v.string()

export type AnyLengthString = v.InferOutput<typeof AnyLengthStringSchema>

export const NumberOfDocumentsSchema = v.pipe(v.number(), v.integer())

export type NumberOfDocuments = v.InferOutput<typeof NumberOfDocumentsSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const DatasetPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      DatasetArn: v.intersect([
        ComprehendDatasetArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset.')),
      ]),
      DatasetName: v.intersect([
        ComprehendArnNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset.')),
      ]),
      DatasetType: v.intersect([
        DatasetTypeSchema,
        v.pipe(v.any(), v.description('The dataset type (training data or test data).')),
      ]),
      DatasetS3Uri: v.intersect([
        S3UriSchema,
        v.pipe(v.any(), v.description('The S3 URI where the dataset is stored.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Description of the dataset.')),
      ]),
      Status: v.intersect([
        DatasetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dataset status. While the system creates the dataset, the status is <code>CREATING</code>. When the dataset is ready to use, the status changes to <code>COMPLETED</code>. ',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of the dataset.')),
      ]),
      NumberOfDocuments: v.intersect([
        NumberOfDocumentsSchema,
        v.pipe(v.any(), v.description('The number of documents in the dataset.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Creation time of the dataset.')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('Time when the data from the dataset becomes available in the data lake.'),
        ),
      ]),
    }),
  ),
  v.description('Properties associated with the dataset.'),
)

export type DatasetProperties = v.InferOutput<typeof DatasetPropertiesSchema>

export const DescribeDatasetResponseSchema = v.partial(
  v.object({
    DatasetProperties: v.intersect([
      DatasetPropertiesSchema,
      v.pipe(v.any(), v.description('The dataset properties.')),
    ]),
  }),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = v.object({
  DatasetArn: v.intersect([
    ComprehendDatasetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the dataset.')),
  ]),
})

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const ComprehendArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-]{1,64}\/[a-zA-Z0-9](-*[a-zA-Z0-9])*((\/dataset\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)|(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*))?/,
  ),
  v.maxCodePoints(256),
)

export type ComprehendArn = v.InferOutput<typeof ComprehendArnSchema>

export const JobNameSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type JobName = v.InferOutput<typeof JobNameSchema>

export const JobStatusSchema = v.picklist([
  'SUBMITTED',
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'STOP_REQUESTED',
  'STOPPED',
])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const InputDataConfigSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon S3 URI for the input data. The URI must be in same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of data files. </p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p>',
        ),
      ),
    ]),
    InputFormat: v.optional(
      v.intersect([
        InputFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how the text in an input file should be processed:</p> <ul> <li> <p> <code>ONE_DOC_PER_FILE</code> - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers.</p> </li> <li> <p> <code>ONE_DOC_PER_LINE</code> - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DocumentReaderConfig: v.optional(
      v.intersect([
        DocumentReaderConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The input properties for an inference job. The document reader config field applies only to non-text inputs for custom analysis.',
  ),
)

export type InputDataConfig = v.InferOutput<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output file.</p> <p>When the topic detection job is finished, the service creates an output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the ouput of the operation.</p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
        ),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p>Provides configuration parameters for the output of inference jobs.</p> <p/>'),
)

export type OutputDataConfig = v.InferOutput<typeof OutputDataConfigSchema>

export const DocumentClassificationJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier assigned to the document classification job.'),
        ),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(
          v.any(),
          v.description('The name that you assigned to the document classification job.'),
        ),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the document classification job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of the job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the document classification job was submitted for processing.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the document classification job completed.')),
      ]),
      DocumentClassifierArn: v.intersect([
        DocumentClassifierArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that identifies the document classifier. '),
        ),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the document classification job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the document classification job.',
          ),
        ),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel')),
      ]),
    }),
  ),
  v.description('Provides information about a document classification job.'),
)

export type DocumentClassificationJobProperties = v.InferOutput<
  typeof DocumentClassificationJobPropertiesSchema
>

export const DescribeDocumentClassificationJobResponseSchema = v.partial(
  v.object({
    DocumentClassificationJobProperties: v.intersect([
      DocumentClassificationJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the properties associated with the document classification job.',
        ),
      ),
    ]),
  }),
)

export type DescribeDocumentClassificationJobResponse = v.InferOutput<
  typeof DescribeDocumentClassificationJobResponseSchema
>

export const DescribeDocumentClassificationJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend generated for the job. The <code>StartDocumentClassificationJob</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeDocumentClassificationJobRequest = v.InferOutput<
  typeof DescribeDocumentClassificationJobRequestSchema
>

export const JobNotFoundExceptionSchema = v.any()

export type JobNotFoundException = v.InferOutput<typeof JobNotFoundExceptionSchema>

export const ModelStatusSchema = v.picklist([
  'SUBMITTED',
  'TRAINING',
  'DELETING',
  'STOP_REQUESTED',
  'STOPPED',
  'IN_ERROR',
  'TRAINED',
  'TRAINED_WITH_WARNING',
])

export type ModelStatus = v.InferOutput<typeof ModelStatusSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const ClassifierEvaluationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      Accuracy: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fraction of the labels that were correct recognized. It is computed by dividing the number of labels in the test documents that were correctly recognized by the total number of labels in the test documents.',
          ),
        ),
      ]),
      Precision: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of the usefulness of the classifier results in the test data. High precision means that the classifier returned substantially more relevant results than irrelevant ones.',
          ),
        ),
      ]),
      Recall: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. ',
          ),
        ),
      ]),
      F1Score: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how accurate the classifier results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
          ),
        ),
      ]),
      MicroPrecision: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. Unlike the Precision metric which comes from averaging the precision of all available labels, this is based on the overall score of all precision scores added together.',
          ),
        ),
      ]),
      MicroRecall: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. Specifically, this indicates how many of the correct categories in the text that the model can predict. It is a percentage of correct categories in the text that can found. Instead of averaging the recall scores of all labels (as with Recall), micro Recall is based on the overall score of all recall scores added together.',
          ),
        ),
      ]),
      MicroF1Score: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how accurate the classifier results are for the test data. It is a combination of the <code>Micro Precision</code> and <code>Micro Recall</code> values. The <code>Micro F1Score</code> is the harmonic mean of the two scores. The highest score is 1, and the worst score is 0.',
          ),
        ),
      ]),
      HammingLoss: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the fraction of labels that are incorrectly predicted. Also seen as the fraction of wrong labels compared to the total number of labels. Scores closer to zero are better.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the result metrics for the test data associated with an documentation classifier.',
  ),
)

export type ClassifierEvaluationMetrics = v.InferOutput<typeof ClassifierEvaluationMetricsSchema>

export const ClassifierMetadataSchema = v.pipe(
  v.partial(
    v.object({
      NumberOfLabels: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of labels in the input data. ')),
      ]),
      NumberOfTrainedDocuments: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of documents in the input data that were used to train the classifier. Typically this is 80 to 90 percent of the input documents.',
          ),
        ),
      ]),
      NumberOfTestDocuments: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of documents in the input data that were used to test the classifier. Typically this is 10 to 20 percent of the input documents, up to 10,000 documents.',
          ),
        ),
      ]),
      EvaluationMetrics: v.intersect([
        ClassifierEvaluationMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the result metrics for the test data associated with an documentation classifier.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a document classifier.'),
)

export type ClassifierMetadata = v.InferOutput<typeof ClassifierMetadataSchema>

export const DocumentClassifierPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      DocumentClassifierArn: v.intersect([
        DocumentClassifierArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that identifies the document classifier.'),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code for the language of the documents that the classifier was trained on.',
          ),
        ),
      ]),
      Status: v.intersect([
        ModelStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the document classifier. If the status is <code>TRAINED</code> the classifier is ready to use. If the status is <code>TRAINED_WITH_WARNINGS</code> the classifier training succeeded, but you should review the warnings returned in the <code>CreateDocumentClassifier</code> response.</p> <p> If the status is <code>FAILED</code> you can see additional information about why the classifier wasn't trained in the <code>Message</code> field.</p>",
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(
          v.any(),
          v.description('Additional information about the status of the classifier.'),
        ),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the document classifier was submitted for training.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that training the document classifier completed.')),
      ]),
      TrainingStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the time when the training starts on documentation classifiers. You are billed for the time interval between this time and the value of TrainingEndTime. ',
          ),
        ),
      ]),
      TrainingEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that training of the document classifier was completed. Indicates the time when the training completes on documentation classifiers. You are billed for the time interval between this time and the value of TrainingStartTime.',
          ),
        ),
      ]),
      InputDataConfig: v.intersect([
        DocumentClassifierInputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the document classifier for training.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        DocumentClassifierOutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides output results configuration parameters for custom classifier jobs.',
          ),
        ),
      ]),
      ClassifierMetadata: v.intersect([
        ClassifierMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the document classifier, including the number of documents used for training the classifier, the number of documents used for test the classifier, and an accuracy rating.',
          ),
        ),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
      Mode: v.intersect([
        DocumentClassifierModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the mode in which the specific classifier was trained. This also indicates the format of input documents and the format of the confusion matrix. Each classifier can only be trained in one mode and this cannot be changed once the classifier is trained.',
          ),
        ),
      ]),
      ModelKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VersionName: v.intersect([
        VersionNameSchema,
        v.pipe(
          v.any(),
          v.description('The version name that you assigned to the document classifier.'),
        ),
      ]),
      SourceModelArn: v.intersect([
        DocumentClassifierArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the document classifier model in your Amazon Web Services account.',
          ),
        ),
      ]),
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel')),
      ]),
    }),
  ),
  v.description('Provides information about a document classifier.'),
)

export type DocumentClassifierProperties = v.InferOutput<typeof DocumentClassifierPropertiesSchema>

export const DescribeDocumentClassifierResponseSchema = v.partial(
  v.object({
    DocumentClassifierProperties: v.intersect([
      DocumentClassifierPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with a document classifier.',
        ),
      ),
    ]),
  }),
)

export type DescribeDocumentClassifierResponse = v.InferOutput<
  typeof DescribeDocumentClassifierResponseSchema
>

export const DescribeDocumentClassifierRequestSchema = v.object({
  DocumentClassifierArn: v.intersect([
    DocumentClassifierArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) that identifies the document classifier. The <code>CreateDocumentClassifier</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeDocumentClassifierRequest = v.InferOutput<
  typeof DescribeDocumentClassifierRequestSchema
>

export const DominantLanguageDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier assigned to the dominant language detection job.'),
        ),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(
          v.any(),
          v.description('The name that you assigned to the dominant language detection job.'),
        ),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the dominant language detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description for the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the dominant language detection job was submitted for processing.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the dominant language detection job completed.'),
        ),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the dominant language detection job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the dominant language detection job.',
          ),
        ),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a dominant language detection job.'),
)

export type DominantLanguageDetectionJobProperties = v.InferOutput<
  typeof DominantLanguageDetectionJobPropertiesSchema
>

export const DescribeDominantLanguageDetectionJobResponseSchema = v.partial(
  v.object({
    DominantLanguageDetectionJobProperties: v.intersect([
      DominantLanguageDetectionJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with a dominant language detection job.',
        ),
      ),
    ]),
  }),
)

export type DescribeDominantLanguageDetectionJobResponse = v.InferOutput<
  typeof DescribeDominantLanguageDetectionJobResponseSchema
>

export const DescribeDominantLanguageDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend generated for the job. The <code>StartDominantLanguageDetectionJob</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeDominantLanguageDetectionJobRequest = v.InferOutput<
  typeof DescribeDominantLanguageDetectionJobRequestSchema
>

export const EndpointStatusSchema = v.picklist([
  'CREATING',
  'DELETING',
  'FAILED',
  'IN_SERVICE',
  'UPDATING',
])

export type EndpointStatus = v.InferOutput<typeof EndpointStatusSchema>

export const EndpointPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      EndpointArn: v.intersect([
        ComprehendEndpointArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the endpoint.')),
      ]),
      Status: v.intersect([
        EndpointStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the status of the endpoint. Because the endpoint updates and creation are asynchronous, so customers will need to wait for the endpoint to be <code>Ready</code> status before making inference requests.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies a reason for failure in cases of <code>Failed</code> status.'),
        ),
      ]),
      ModelArn: v.intersect([
        ComprehendModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
          ),
        ),
      ]),
      DesiredModelArn: v.intersect([
        ComprehendModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the new model to use for updating an existing endpoint. This ARN is going to be different from the model ARN when the update is in progress',
          ),
        ),
      ]),
      DesiredInferenceUnits: v.intersect([
        InferenceUnitsIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
          ),
        ),
      ]),
      CurrentInferenceUnits: v.intersect([
        InferenceUnitsIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of inference units currently used by the model using this endpoint.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The creation date and time of the endpoint.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the endpoint was last modified.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
          ),
        ),
      ]),
      DesiredDataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Data access role ARN to use in case the new model is encrypted with a customer KMS key.',
          ),
        ),
      ]),
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel')),
      ]),
    }),
  ),
  v.description(
    'Specifies information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
  ),
)

export type EndpointProperties = v.InferOutput<typeof EndpointPropertiesSchema>

export const DescribeEndpointResponseSchema = v.partial(
  v.object({
    EndpointProperties: v.intersect([
      EndpointPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('Describes information associated with the specific endpoint.'),
      ),
    ]),
  }),
)

export type DescribeEndpointResponse = v.InferOutput<typeof DescribeEndpointResponseSchema>

export const DescribeEndpointRequestSchema = v.object({
  EndpointArn: v.intersect([
    ComprehendEndpointArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Number (ARN) of the endpoint being described.'),
    ),
  ]),
})

export type DescribeEndpointRequest = v.InferOutput<typeof DescribeEndpointRequestSchema>

export const EntitiesDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The identifier assigned to the entities detection job.')),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The name that you assigned the entities detection job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the entities detection job was submitted for processing.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the entities detection job completed')),
      ]),
      EntityRecognizerArn: v.intersect([
        EntityRecognizerArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that identifies the entity recognizer.'),
        ),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the entities detection job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the entities detection job. ',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('The language code of the input documents.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the flywheel associated with this job.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about an entities detection job.'),
)

export type EntitiesDetectionJobProperties = v.InferOutput<
  typeof EntitiesDetectionJobPropertiesSchema
>

export const DescribeEntitiesDetectionJobResponseSchema = v.partial(
  v.object({
    EntitiesDetectionJobProperties: v.intersect([
      EntitiesDetectionJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with an entities detection job.',
        ),
      ),
    ]),
  }),
)

export type DescribeEntitiesDetectionJobResponse = v.InferOutput<
  typeof DescribeEntitiesDetectionJobResponseSchema
>

export const DescribeEntitiesDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend generated for the job. The <code>StartEntitiesDetectionJob</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeEntitiesDetectionJobRequest = v.InferOutput<
  typeof DescribeEntitiesDetectionJobRequestSchema
>

export const EntityRecognizerEvaluationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      Precision: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
          ),
        ),
      ]),
      Recall: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how complete the recognizer results are for the test data. High recall means that the recognizer returned most of the relevant results.',
          ),
        ),
      ]),
      F1Score: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how accurate the recognizer results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. For plain text entity recognizer models, the range is 0 to 100, where 100 is the best score. For PDF/Word entity recognizer models, the range is 0 to 1, where 1 is the best score. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about the accuracy of an entity recognizer. '),
)

export type EntityRecognizerEvaluationMetrics = v.InferOutput<
  typeof EntityRecognizerEvaluationMetricsSchema
>

export const EntityTypesEvaluationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      Precision: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of the usefulness of the recognizer results for a specific entity type in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
          ),
        ),
      ]),
      Recall: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how complete the recognizer results are for a specific entity type in the test data. High recall means that the recognizer returned most of the relevant results.',
          ),
        ),
      ]),
      F1Score: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A measure of how accurate the recognizer results are for a specific entity type in the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Detailed information about the accuracy of an entity recognizer for a specific entity type. ',
  ),
)

export type EntityTypesEvaluationMetrics = v.InferOutput<typeof EntityTypesEvaluationMetricsSchema>

export const EntityRecognizerMetadataEntityTypesListItemSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        AnyLengthStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Type of entity from the list of entity types in the metadata of an entity recognizer. ',
          ),
        ),
      ]),
      EvaluationMetrics: v.intersect([
        EntityTypesEvaluationMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detailed information about the accuracy of the entity recognizer for a specific item on the list of entity types. ',
          ),
        ),
      ]),
      NumberOfTrainMentions: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the number of times the given entity type was seen in the training data. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Individual item from the list of entity types in the metadata of an entity recognizer.',
  ),
)

export type EntityRecognizerMetadataEntityTypesListItem = v.InferOutput<
  typeof EntityRecognizerMetadataEntityTypesListItemSchema
>

export const EntityRecognizerMetadataEntityTypesListSchema = v.array(
  EntityRecognizerMetadataEntityTypesListItemSchema,
)

export type EntityRecognizerMetadataEntityTypesList = v.InferOutput<
  typeof EntityRecognizerMetadataEntityTypesListSchema
>

export const EntityRecognizerMetadataSchema = v.pipe(
  v.partial(
    v.object({
      NumberOfTrainedDocuments: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of documents in the input data that were used to train the entity recognizer. Typically this is 80 to 90 percent of the input documents.',
          ),
        ),
      ]),
      NumberOfTestDocuments: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of documents in the input data that were used to test the entity recognizer. Typically this is 10 to 20 percent of the input documents.',
          ),
        ),
      ]),
      EvaluationMetrics: v.intersect([
        EntityRecognizerEvaluationMetricsSchema,
        v.pipe(
          v.any(),
          v.description('Detailed information about the accuracy of an entity recognizer.'),
        ),
      ]),
      EntityTypes: v.intersect([
        EntityRecognizerMetadataEntityTypesListSchema,
        v.pipe(v.any(), v.description('Entity types from the metadata of an entity recognizer.')),
      ]),
    }),
  ),
  v.description('Detailed information about an entity recognizer.'),
)

export type EntityRecognizerMetadata = v.InferOutput<typeof EntityRecognizerMetadataSchema>

export const EntityRecognizerOutputDataConfigSchema = v.pipe(
  v.partial(
    v.object({
      FlywheelStatsS3Prefix: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Output data configuration.'),
)

export type EntityRecognizerOutputDataConfig = v.InferOutput<
  typeof EntityRecognizerOutputDataConfigSchema
>

export const EntityRecognizerPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      EntityRecognizerArn: v.intersect([
        EntityRecognizerArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that identifies the entity recognizer.'),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The language of the input documents. All documents must be in the same language. Only English ("en") is currently supported.',
          ),
        ),
      ]),
      Status: v.intersect([
        ModelStatusSchema,
        v.pipe(v.any(), v.description('Provides the status of the entity recognizer.')),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description(' A description of the status of the recognizer.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the recognizer was submitted for processing.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the recognizer creation completed.')),
      ]),
      TrainingStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that training of the entity recognizer started.')),
      ]),
      TrainingEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that training of the entity recognizer was completed.'),
        ),
      ]),
      InputDataConfig: v.intersect([
        EntityRecognizerInputDataConfigSchema,
        v.pipe(v.any(), v.description('The input data properties of an entity recognizer.')),
      ]),
      RecognizerMetadata: v.intersect([
        EntityRecognizerMetadataSchema,
        v.pipe(v.any(), v.description(' Provides information about an entity recognizer.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
      ModelKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VersionName: v.intersect([
        VersionNameSchema,
        v.pipe(v.any(), v.description('The version name you assigned to the entity recognizer.')),
      ]),
      SourceModelArn: v.intersect([
        EntityRecognizerArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the entity recognizer model in your Amazon Web Services account.',
          ),
        ),
      ]),
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel')),
      ]),
      OutputDataConfig: v.intersect([
        EntityRecognizerOutputDataConfigSchema,
        v.pipe(v.any(), v.description('Output data configuration.')),
      ]),
    }),
  ),
  v.description('Describes information about an entity recognizer.'),
)

export type EntityRecognizerProperties = v.InferOutput<typeof EntityRecognizerPropertiesSchema>

export const DescribeEntityRecognizerResponseSchema = v.partial(
  v.object({
    EntityRecognizerProperties: v.intersect([
      EntityRecognizerPropertiesSchema,
      v.pipe(v.any(), v.description('Describes information associated with an entity recognizer.')),
    ]),
  }),
)

export type DescribeEntityRecognizerResponse = v.InferOutput<
  typeof DescribeEntityRecognizerResponseSchema
>

export const DescribeEntityRecognizerRequestSchema = v.object({
  EntityRecognizerArn: v.intersect([
    EntityRecognizerArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) that identifies the entity recognizer.'),
    ),
  ]),
})

export type DescribeEntityRecognizerRequest = v.InferOutput<
  typeof DescribeEntityRecognizerRequestSchema
>

export const EventTypeStringSchema = v.pipe(
  v.string(),
  v.regex(/[A-Z_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(40),
)

export type EventTypeString = v.InferOutput<typeof EventTypeStringSchema>

export const TargetEventTypesSchema = v.pipe(v.array(EventTypeStringSchema), v.minLength(1))

export type TargetEventTypes = v.InferOutput<typeof TargetEventTypesSchema>

export const EventsDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The identifier assigned to the events detection job.')),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The name you assigned the events detection job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the events detection job.')),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of the events detection job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the events detection job was submitted for processing.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the events detection job completed.')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the events detection job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the events detection job.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('The language code of the input documents.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      TargetEventTypes: v.intersect([
        TargetEventTypesSchema,
        v.pipe(v.any(), v.description('The types of events that are detected by the job.')),
      ]),
    }),
  ),
  v.description('Provides information about an events detection job.'),
)

export type EventsDetectionJobProperties = v.InferOutput<typeof EventsDetectionJobPropertiesSchema>

export const DescribeEventsDetectionJobResponseSchema = v.partial(
  v.object({
    EventsDetectionJobProperties: v.intersect([
      EventsDetectionJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with an event detection job.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventsDetectionJobResponse = v.InferOutput<
  typeof DescribeEventsDetectionJobResponseSchema
>

export const DescribeEventsDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the events detection job.')),
  ]),
})

export type DescribeEventsDetectionJobRequest = v.InferOutput<
  typeof DescribeEventsDetectionJobRequestSchema
>

export const FlywheelStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'DELETING',
  'FAILED',
])

export type FlywheelStatus = v.InferOutput<typeof FlywheelStatusSchema>

export const FlywheelIterationIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9]{8}T[0-9]{6}Z/),
  v.maxCodePoints(63),
)

export type FlywheelIterationId = v.InferOutput<typeof FlywheelIterationIdSchema>

export const FlywheelPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel.')),
      ]),
      ActiveModelArn: v.intersect([
        ComprehendModelArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Number (ARN) of the active model version.'),
        ),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
          ),
        ),
      ]),
      TaskConfig: v.intersect([
        TaskConfigSchema,
        v.pipe(
          v.any(),
          v.description('Configuration about the custom classifier associated with the flywheel.'),
        ),
      ]),
      DataLakeS3Uri: v.intersect([
        S3UriSchema,
        v.pipe(v.any(), v.description('Amazon S3 URI of the data lake location. ')),
      ]),
      DataSecurityConfig: v.intersect([
        DataSecurityConfigSchema,
        v.pipe(v.any(), v.description('Data security configuration.')),
      ]),
      Status: v.intersect([
        FlywheelStatusSchema,
        v.pipe(v.any(), v.description('The status of the flywheel.')),
      ]),
      ModelType: v.intersect([
        ModelTypeSchema,
        v.pipe(v.any(), v.description("Model type of the flywheel's model.")),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of the flywheel.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Creation time of the flywheel.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Last modified time for the flywheel.')),
      ]),
      LatestFlywheelIteration: v.intersect([
        FlywheelIterationIdSchema,
        v.pipe(v.any(), v.description('The most recent flywheel iteration.')),
      ]),
    }),
  ),
  v.description('The flywheel properties.'),
)

export type FlywheelProperties = v.InferOutput<typeof FlywheelPropertiesSchema>

export const DescribeFlywheelResponseSchema = v.partial(
  v.object({
    FlywheelProperties: v.intersect([
      FlywheelPropertiesSchema,
      v.pipe(v.any(), v.description('The flywheel properties.')),
    ]),
  }),
)

export type DescribeFlywheelResponse = v.InferOutput<typeof DescribeFlywheelResponseSchema>

export const DescribeFlywheelRequestSchema = v.object({
  FlywheelArn: v.intersect([
    ComprehendFlywheelArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel.')),
  ]),
})

export type DescribeFlywheelRequest = v.InferOutput<typeof DescribeFlywheelRequestSchema>

export const FlywheelIterationStatusSchema = v.picklist([
  'TRAINING',
  'EVALUATING',
  'COMPLETED',
  'FAILED',
  'STOP_REQUESTED',
  'STOPPED',
])

export type FlywheelIterationStatus = v.InferOutput<typeof FlywheelIterationStatusSchema>

export const FlywheelModelEvaluationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      AverageF1Score: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The average F1 score from the evaluation metrics.')),
      ]),
      AveragePrecision: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Average precision metric for the model.')),
      ]),
      AverageRecall: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Average recall metric for the model.')),
      ]),
      AverageAccuracy: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Average accuracy metric for the model.')),
      ]),
    }),
  ),
  v.description('The evaluation metrics associated with the evaluated model.'),
)

export type FlywheelModelEvaluationMetrics = v.InferOutput<
  typeof FlywheelModelEvaluationMetricsSchema
>

export const FlywheelIterationPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      FlywheelIterationId: v.intersect([
        FlywheelIterationIdSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The creation start time of the flywheel iteration.')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The completion time of this flywheel iteration.')),
      ]),
      Status: v.intersect([
        FlywheelIterationStatusSchema,
        v.pipe(v.any(), v.description('The status of the flywheel iteration.')),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of the flywheel iteration.')),
      ]),
      EvaluatedModelArn: v.intersect([
        ComprehendModelArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the evaluated model associated with this flywheel iteration.'),
        ),
      ]),
      EvaluatedModelMetrics: FlywheelModelEvaluationMetricsSchema,
      TrainedModelArn: v.intersect([
        ComprehendModelArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the trained model associated with this flywheel iteration.'),
        ),
      ]),
      TrainedModelMetrics: v.intersect([
        FlywheelModelEvaluationMetricsSchema,
        v.pipe(v.any(), v.description('The metrics associated with the trained model.')),
      ]),
      EvaluationManifestS3Prefix: v.intersect([
        S3UriSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('The configuration properties of a flywheel iteration.'),
)

export type FlywheelIterationProperties = v.InferOutput<typeof FlywheelIterationPropertiesSchema>

export const DescribeFlywheelIterationResponseSchema = v.partial(
  v.object({
    FlywheelIterationProperties: v.intersect([
      FlywheelIterationPropertiesSchema,
      v.pipe(v.any(), v.description('The configuration properties of a flywheel iteration.')),
    ]),
  }),
)

export type DescribeFlywheelIterationResponse = v.InferOutput<
  typeof DescribeFlywheelIterationResponseSchema
>

export const DescribeFlywheelIterationRequestSchema = v.object({
  FlywheelArn: v.intersect([ComprehendFlywheelArnSchema, v.pipe(v.any(), v.description('<p/>'))]),
  FlywheelIterationId: v.intersect([
    FlywheelIterationIdSchema,
    v.pipe(v.any(), v.description('<p/>')),
  ]),
})

export type DescribeFlywheelIterationRequest = v.InferOutput<
  typeof DescribeFlywheelIterationRequestSchema
>

export const KeyPhrasesDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The identifier assigned to the key phrases detection job.')),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the key phrases detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The name that you assigned the key phrases detection job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the key phrases detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the key phrases detection job was submitted for processing.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the key phrases detection job completed.')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the key phrases detection job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the key phrases detection job.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('The language code of the input documents.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a key phrases detection job.'),
)

export type KeyPhrasesDetectionJobProperties = v.InferOutput<
  typeof KeyPhrasesDetectionJobPropertiesSchema
>

export const DescribeKeyPhrasesDetectionJobResponseSchema = v.partial(
  v.object({
    KeyPhrasesDetectionJobProperties: v.intersect([
      KeyPhrasesDetectionJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with a key phrases detection job. ',
        ),
      ),
    ]),
  }),
)

export type DescribeKeyPhrasesDetectionJobResponse = v.InferOutput<
  typeof DescribeKeyPhrasesDetectionJobResponseSchema
>

export const DescribeKeyPhrasesDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend generated for the job. The <code>StartKeyPhrasesDetectionJob</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeKeyPhrasesDetectionJobRequest = v.InferOutput<
  typeof DescribeKeyPhrasesDetectionJobRequestSchema
>

export const PiiOutputDataConfigSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When you use the <code>PiiOutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. </p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
        ),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides configuration parameters for the output of PII entity detection jobs.'),
)

export type PiiOutputDataConfig = v.InferOutput<typeof PiiOutputDataConfigSchema>

export const ListOfPiiEntityTypesSchema = v.array(PiiEntityTypeSchema)

export type ListOfPiiEntityTypes = v.InferOutput<typeof ListOfPiiEntityTypesSchema>

export const PiiEntitiesDetectionMaskModeSchema = v.picklist([
  'MASK',
  'REPLACE_WITH_PII_ENTITY_TYPE',
])

export type PiiEntitiesDetectionMaskMode = v.InferOutput<typeof PiiEntitiesDetectionMaskModeSchema>

export const MaskCharacterSchema = v.pipe(v.string(), v.regex(/[!@#$%&*]/), v.codePoints(1))

export type MaskCharacter = v.InferOutput<typeof MaskCharacterSchema>

export const RedactionConfigSchema = v.pipe(
  v.partial(
    v.object({
      PiiEntityTypes: v.intersect([
        ListOfPiiEntityTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of the types of PII entities that Amazon Comprehend detects in the input text for your request.',
          ),
        ),
      ]),
      MaskMode: v.intersect([
        PiiEntitiesDetectionMaskModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the PII entity is redacted with the mask character or the entity type.',
          ),
        ),
      ]),
      MaskCharacter: v.intersect([
        MaskCharacterSchema,
        v.pipe(
          v.any(),
          v.description('A character that replaces each character in the redacted PII entity.'),
        ),
      ]),
    }),
  ),
  v.description('Provides configuration parameters for PII entity redaction.'),
)

export type RedactionConfig = v.InferOutput<typeof RedactionConfigSchema>

export const PiiEntitiesDetectionModeSchema = v.picklist(['ONLY_REDACTION', 'ONLY_OFFSETS'])

export type PiiEntitiesDetectionMode = v.InferOutput<typeof PiiEntitiesDetectionModeSchema>

export const PiiEntitiesDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier assigned to the PII entities detection job.'),
        ),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the PII entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(
          v.any(),
          v.description('The name that you assigned the PII entities detection job.'),
        ),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the PII entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the PII entities detection job was submitted for processing.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the PII entities detection job completed.')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(v.any(), v.description('The input properties for a PII entities detection job.')),
      ]),
      OutputDataConfig: v.intersect([
        PiiOutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the PII entities detection job.',
          ),
        ),
      ]),
      RedactionConfig: v.intersect([
        RedactionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('The language code of the input documents')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      Mode: v.intersect([
        PiiEntitiesDetectionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a PII entities detection job.'),
)

export type PiiEntitiesDetectionJobProperties = v.InferOutput<
  typeof PiiEntitiesDetectionJobPropertiesSchema
>

export const DescribePiiEntitiesDetectionJobResponseSchema = v.partial(
  v.object({ PiiEntitiesDetectionJobProperties: PiiEntitiesDetectionJobPropertiesSchema }),
)

export type DescribePiiEntitiesDetectionJobResponse = v.InferOutput<
  typeof DescribePiiEntitiesDetectionJobResponseSchema
>

export const DescribePiiEntitiesDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribePiiEntitiesDetectionJobRequest = v.InferOutput<
  typeof DescribePiiEntitiesDetectionJobRequestSchema
>

export const DescribeResourcePolicyResponseSchema = v.partial(
  v.object({
    ResourcePolicy: v.intersect([
      PolicySchema,
      v.pipe(v.any(), v.description('The JSON body of the resource-based policy.')),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the policy was created.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the policy was last modified.')),
    ]),
    PolicyRevisionId: v.intersect([
      PolicyRevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
        ),
      ),
    ]),
  }),
)

export type DescribeResourcePolicyResponse = v.InferOutput<
  typeof DescribeResourcePolicyResponseSchema
>

export const DescribeResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ComprehendModelArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the custom model version that has the resource policy.',
      ),
    ),
  ]),
})

export type DescribeResourcePolicyRequest = v.InferOutput<
  typeof DescribeResourcePolicyRequestSchema
>

export const SentimentDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The identifier assigned to the sentiment detection job.')),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The name that you assigned to the sentiment detection job')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the sentiment detection job was submitted for processing.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the sentiment detection job ended.')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the sentiment detection job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the sentiment detection job.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('The language code of the input documents.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a sentiment detection job.'),
)

export type SentimentDetectionJobProperties = v.InferOutput<
  typeof SentimentDetectionJobPropertiesSchema
>

export const DescribeSentimentDetectionJobResponseSchema = v.partial(
  v.object({
    SentimentDetectionJobProperties: v.intersect([
      SentimentDetectionJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with a sentiment detection job.',
        ),
      ),
    ]),
  }),
)

export type DescribeSentimentDetectionJobResponse = v.InferOutput<
  typeof DescribeSentimentDetectionJobResponseSchema
>

export const DescribeSentimentDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeSentimentDetectionJobRequest = v.InferOutput<
  typeof DescribeSentimentDetectionJobRequestSchema
>

export const TargetedSentimentDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier assigned to the targeted sentiment detection job.'),
        ),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(
          v.any(),
          v.description('The name that you assigned to the targeted sentiment detection job.'),
        ),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the targeted sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the targeted sentiment detection job was submitted for processing.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the targeted sentiment detection job ended.')),
      ]),
      InputDataConfig: InputDataConfigSchema,
      OutputDataConfig: OutputDataConfigSchema,
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('The language code of the input documents.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt the data on the storage volume attached to the ML compute instance(s) that process the targeted sentiment detection job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: VpcConfigSchema,
    }),
  ),
  v.description('Provides information about a targeted sentiment detection job.'),
)

export type TargetedSentimentDetectionJobProperties = v.InferOutput<
  typeof TargetedSentimentDetectionJobPropertiesSchema
>

export const DescribeTargetedSentimentDetectionJobResponseSchema = v.partial(
  v.object({
    TargetedSentimentDetectionJobProperties: v.intersect([
      TargetedSentimentDetectionJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with a targeted sentiment detection job.',
        ),
      ),
    ]),
  }),
)

export type DescribeTargetedSentimentDetectionJobResponse = v.InferOutput<
  typeof DescribeTargetedSentimentDetectionJobResponseSchema
>

export const DescribeTargetedSentimentDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend generated for the job. The <code>StartTargetedSentimentDetectionJob</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeTargetedSentimentDetectionJobRequest = v.InferOutput<
  typeof DescribeTargetedSentimentDetectionJobRequestSchema
>

export const TopicsDetectionJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The identifier assigned to the topic detection job.')),
      ]),
      JobArn: v.intersect([
        ComprehendArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:topics-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The name of the topic detection job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the topic detection job. If the status is <code>Failed</code>, the reason for the failure is shown in the <code>Message</code> field.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description for the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the topic detection job was submitted for processing.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the topic detection job was completed.')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration supplied when you created the topic detection job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration supplied when you created the topic detection job.',
          ),
        ),
      ]),
      NumberOfTopics: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of topics to detect supplied when you created the topic detection job. The default is 10. ',
          ),
        ),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your job data. ',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a topic detection job.'),
)

export type TopicsDetectionJobProperties = v.InferOutput<typeof TopicsDetectionJobPropertiesSchema>

export const DescribeTopicsDetectionJobResponseSchema = v.partial(
  v.object({
    TopicsDetectionJobProperties: v.intersect([
      TopicsDetectionJobPropertiesSchema,
      v.pipe(v.any(), v.description('The list of properties for the requested job.')),
    ]),
  }),
)

export type DescribeTopicsDetectionJobResponse = v.InferOutput<
  typeof DescribeTopicsDetectionJobResponseSchema
>

export const DescribeTopicsDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier assigned by the user to the detection job.')),
  ]),
})

export type DescribeTopicsDetectionJobRequest = v.InferOutput<
  typeof DescribeTopicsDetectionJobRequestSchema
>

export const DetectDominantLanguageResponseSchema = v.partial(
  v.object({
    Languages: v.intersect([
      ListOfDominantLanguagesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Array of languages that Amazon Comprehend detected in the input text. The array is sorted in descending order of the score (the dominant language is always the first element in the array).</p> <p>For each language, the response returns the RFC 5646 language code and the level of confidence that Amazon Comprehend has in the accuracy of its inference. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.</p>',
        ),
      ),
    ]),
  }),
)

export type DetectDominantLanguageResponse = v.InferOutput<
  typeof DetectDominantLanguageResponseSchema
>

export const DetectDominantLanguageRequestSchema = v.object({
  Text: v.intersect([
    CustomerInputStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A UTF-8 text string. The string must contain at least 20 characters. The maximum string size is 100 KB.',
      ),
    ),
  ]),
})

export type DetectDominantLanguageRequest = v.InferOutput<
  typeof DetectDominantLanguageRequestSchema
>

export const BlockTypeSchema = v.picklist(['LINE', 'WORD'])

export type BlockType = v.InferOutput<typeof BlockTypeSchema>

export const BoundingBoxSchema = v.pipe(
  v.partial(
    v.object({
      Height: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The height of the bounding box as a ratio of the overall document page height.',
          ),
        ),
      ]),
      Left: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The left coordinate of the bounding box as a ratio of overall document page width.',
          ),
        ),
      ]),
      Top: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The top coordinate of the bounding box as a ratio of overall document page height.',
          ),
        ),
      ]),
      Width: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The width of the bounding box as a ratio of the overall document page width.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The bounding box around the detected page or around an element on a document page. The left (x-coordinate) and top (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_BoundingBox.html">BoundingBox</a> in the Amazon Textract API reference.</p>',
  ),
)

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const PointSchema = v.pipe(
  v.partial(
    v.object({
      X: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The value of the X coordinate for a point on a polygon')),
      ]),
      Y: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The value of the Y coordinate for a point on a polygon')),
      ]),
    }),
  ),
  v.description(
    '<p>The X and Y coordinates of a point on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Point.html">Point</a> in the Amazon Textract API reference.</p>',
  ),
)

export type Point = v.InferOutput<typeof PointSchema>

export const PolygonSchema = v.array(PointSchema)

export type Polygon = v.InferOutput<typeof PolygonSchema>

export const GeometrySchema = v.pipe(
  v.partial(
    v.object({
      BoundingBox: v.intersect([
        BoundingBoxSchema,
        v.pipe(
          v.any(),
          v.description(
            'An axis-aligned coarse representation of the location of the recognized item on the document page.',
          ),
        ),
      ]),
      Polygon: v.intersect([
        PolygonSchema,
        v.pipe(
          v.any(),
          v.description(
            'Within the bounding box, a fine-grained polygon around the recognized item.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about the location of items on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Geometry.html">Geometry</a> in the Amazon Textract API reference.</p>',
  ),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const RelationshipTypeSchema = v.literal('CHILD')

export type RelationshipType = v.InferOutput<typeof RelationshipTypeSchema>

export const RelationshipsListItemSchema = v.pipe(
  v.partial(
    v.object({
      Ids: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('Identifers of the child blocks.')),
      ]),
      Type: v.intersect([
        RelationshipTypeSchema,
        v.pipe(v.any(), v.description('Only supported relationship is a child relationship.')),
      ]),
    }),
  ),
  v.description('List of child blocks for the current block.'),
)

export type RelationshipsListItem = v.InferOutput<typeof RelationshipsListItemSchema>

export const ListOfRelationshipsSchema = v.array(RelationshipsListItemSchema)

export type ListOfRelationships = v.InferOutput<typeof ListOfRelationshipsSchema>

export const BlockSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique identifier for the block.')),
      ]),
      BlockType: v.intersect([
        BlockTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The block represents a line of text or one word of text.</p> <ul> <li> <p>WORD - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p>LINE - A string of tab-delimited, contiguous words that are detected on a document page</p> </li> </ul>",
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The word or line of text extracted from the block.')),
      ]),
      Page: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Page number where the block appears.')),
      ]),
      Geometry: v.intersect([
        GeometrySchema,
        v.pipe(
          v.any(),
          v.description('Co-ordinates of the rectangle or polygon that contains the text.'),
        ),
      ]),
      Relationships: v.intersect([
        ListOfRelationshipsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of child blocks of the current block. For example, a LINE object has child blocks for each WORD block that's part of the line of text. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about each word or line of text in the input document.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Block.html">Block</a> in the Amazon Textract API reference.</p>',
  ),
)

export type Block = v.InferOutput<typeof BlockSchema>

export const ListOfBlocksSchema = v.array(BlockSchema)

export type ListOfBlocks = v.InferOutput<typeof ListOfBlocksSchema>

export const DetectEntitiesResponseSchema = v.partial(
  v.object({
    Entities: v.intersect([
      ListOfEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A collection of entities identified in the input text. For each entity, the response provides the entity text, entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection. </p> <p>If your request uses a custom entity recognition model, Amazon Comprehend detects the entities that the model is trained to recognize. Otherwise, it detects the default entity types. For a list of default entity types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide. </p>',
        ),
      ),
    ]),
    DocumentMetadata: v.intersect([
      DocumentMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the document, discovered during text extraction. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
        ),
      ),
    ]),
    DocumentType: v.intersect([
      ListOfDocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The document type for each page in the input document. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
        ),
      ),
    ]),
    Blocks: v.intersect([
      ListOfBlocksSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information about each block of text in the input document. Blocks are nested. A page block contains a block for each line of text, which contains a block for each word. </p> <p>The <code>Block</code> content for a Word input document does not include a <code>Geometry</code> field.</p> <p>The <code>Block</code> field is not present in the response for plain-text inputs.</p>',
        ),
      ),
    ]),
    Errors: v.intersect([
      ListOfErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
        ),
      ),
    ]),
  }),
)

export type DetectEntitiesResponse = v.InferOutput<typeof DetectEntitiesResponseSchema>

export const EntityRecognizerEndpointArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer-endpoint\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  ),
  v.maxCodePoints(256),
)

export type EntityRecognizerEndpointArn = v.InferOutput<typeof EntityRecognizerEndpointArnSchema>

export const DetectEntitiesRequestSchema = v.partial(
  v.object({
    Text: v.intersect([
      CustomerInputStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A UTF-8 text string. The maximum string size is 100 KB. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
        ),
      ),
    ]),
    LanguageCode: v.intersect([
      LanguageCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. If your request includes the endpoint for a custom entity recognition model, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you specify here.</p> <p>All input documents must be in the same language.</p>',
        ),
      ),
    ]),
    EndpointArn: v.intersect([
      EntityRecognizerEndpointArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name of an endpoint that is associated with a custom entity recognition model. Provide an endpoint if you want to detect entities by using your own custom model instead of the default model that is used by Amazon Comprehend.</p> <p>If you specify an endpoint, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you provide in your request.</p> <p>For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.</p>',
        ),
      ),
    ]),
    Bytes: v.intersect([
      SemiStructuredDocumentBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This field applies only when you use a custom entity recognition model that was trained with PDF annotations. For other cases, enter your text input in the <code>Text</code> field.</p> <p> Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. Using a plain-text file in the <code>Bytes</code> parameter is equivelent to using the <code>Text</code> parameter (the <code>Entities</code> field in the response is identical).</p> <p>You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to detect entities, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
        ),
      ),
    ]),
    DocumentReaderConfig: v.intersect([
      DocumentReaderConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
        ),
      ),
    ]),
  }),
)

export type DetectEntitiesRequest = v.InferOutput<typeof DetectEntitiesRequestSchema>

export const DetectKeyPhrasesResponseSchema = v.partial(
  v.object({
    KeyPhrases: v.intersect([
      ListOfKeyPhrasesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of key phrases that Amazon Comprehend identified in the input text. For each key phrase, the response provides the text of the key phrase, where the key phrase begins and ends, and the level of confidence that Amazon Comprehend has in the accuracy of the detection. ',
        ),
      ),
    ]),
  }),
)

export type DetectKeyPhrasesResponse = v.InferOutput<typeof DetectKeyPhrasesResponseSchema>

export const DetectKeyPhrasesRequestSchema = v.object({
  Text: v.intersect([
    CustomerInputStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A UTF-8 text string. The string must contain less than 100 KB of UTF-8 encoded characters.',
      ),
    ),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type DetectKeyPhrasesRequest = v.InferOutput<typeof DetectKeyPhrasesRequestSchema>

export const PiiEntitySchema = v.pipe(
  v.partial(
    v.object({
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          ),
        ),
      ]),
      Type: v.intersect([
        PiiEntityTypeSchema,
        v.pipe(v.any(), v.description("The entity's type.")),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based offset from the beginning of the source text to the first character in the entity.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based offset from the beginning of the source text to the last character in the entity.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a PII entity.'),
)

export type PiiEntity = v.InferOutput<typeof PiiEntitySchema>

export const ListOfPiiEntitiesSchema = v.array(PiiEntitySchema)

export type ListOfPiiEntities = v.InferOutput<typeof ListOfPiiEntitiesSchema>

export const DetectPiiEntitiesResponseSchema = v.partial(
  v.object({
    Entities: v.intersect([
      ListOfPiiEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of PII entities identified in the input text. For each entity, the response provides the entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection.',
        ),
      ),
    ]),
  }),
)

export type DetectPiiEntitiesResponse = v.InferOutput<typeof DetectPiiEntitiesResponseSchema>

export const DetectPiiEntitiesRequestSchema = v.object({
  Text: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A UTF-8 text string. The maximum string size is 100 KB.')),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. Currently, English is the only valid language.',
      ),
    ),
  ]),
})

export type DetectPiiEntitiesRequest = v.InferOutput<typeof DetectPiiEntitiesRequestSchema>

export const DetectSentimentResponseSchema = v.partial(
  v.object({
    Sentiment: v.intersect([
      SentimentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The inferred sentiment that Amazon Comprehend has the highest level of confidence in.',
        ),
      ),
    ]),
    SentimentScore: v.intersect([
      SentimentScoreSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that lists the sentiments, and their corresponding confidence levels.',
        ),
      ),
    ]),
  }),
)

export type DetectSentimentResponse = v.InferOutput<typeof DetectSentimentResponseSchema>

export const DetectSentimentRequestSchema = v.object({
  Text: v.intersect([
    CustomerInputStringSchema,
    v.pipe(v.any(), v.description('A UTF-8 text string. The maximum string size is 5 KB.')),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type DetectSentimentRequest = v.InferOutput<typeof DetectSentimentRequestSchema>

export const DetectSyntaxResponseSchema = v.partial(
  v.object({
    SyntaxTokens: v.intersect([
      ListOfSyntaxTokensSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of syntax tokens describing the text. For each token, the response provides the text, the token type, where the text begins and ends, and the level of confidence that Amazon Comprehend has that the token is correct. For a list of token types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
        ),
      ),
    ]),
  }),
)

export type DetectSyntaxResponse = v.InferOutput<typeof DetectSyntaxResponseSchema>

export const DetectSyntaxRequestSchema = v.object({
  Text: v.intersect([
    CustomerInputStringSchema,
    v.pipe(v.any(), v.description('A UTF-8 string. The maximum string size is 5 KB.')),
  ]),
  LanguageCode: v.intersect([
    SyntaxLanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language code of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt").',
      ),
    ),
  ]),
})

export type DetectSyntaxRequest = v.InferOutput<typeof DetectSyntaxRequestSchema>

export const DetectTargetedSentimentResponseSchema = v.partial(
  v.object({
    Entities: v.intersect([
      ListOfTargetedSentimentEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Targeted sentiment analysis for each of the entities identified in the input text.',
        ),
      ),
    ]),
  }),
)

export type DetectTargetedSentimentResponse = v.InferOutput<
  typeof DetectTargetedSentimentResponseSchema
>

export const DetectTargetedSentimentRequestSchema = v.object({
  Text: v.intersect([
    CustomerInputStringSchema,
    v.pipe(v.any(), v.description('A UTF-8 text string. The maximum string length is 5 KB.')),
  ]),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. Currently, English is the only supported language.',
      ),
    ),
  ]),
})

export type DetectTargetedSentimentRequest = v.InferOutput<
  typeof DetectTargetedSentimentRequestSchema
>

export const ImportModelResponseSchema = v.partial(
  v.object({
    ModelArn: v.intersect([
      ComprehendModelArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the custom model being imported.'),
      ),
    ]),
  }),
)

export type ImportModelResponse = v.InferOutput<typeof ImportModelResponseSchema>

export const ImportModelRequestSchema = v.object({
  SourceModelArn: v.intersect([
    ComprehendModelArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the custom model to import.')),
  ]),
  ModelName: v.optional(
    v.intersect([
      ComprehendArnNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name to assign to the custom model that is created in Amazon Comprehend by this import.',
        ),
      ),
    ]),
  ),
  VersionName: v.optional(
    v.intersect([
      VersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version name given to the custom model that is created by this import. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the account/Region.',
        ),
      ),
    ]),
  ),
  ModelKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DataAccessRoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to use Amazon Key Management Service (KMS) to encrypt or decrypt the custom model.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the custom model that is created by this import. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type ImportModelRequest = v.InferOutput<typeof ImportModelRequestSchema>

export const DatasetPropertiesListSchema = v.array(DatasetPropertiesSchema)

export type DatasetPropertiesList = v.InferOutput<typeof DatasetPropertiesListSchema>

export const ListDatasetsResponseSchema = v.partial(
  v.object({
    DatasetPropertiesList: v.intersect([
      DatasetPropertiesListSchema,
      v.pipe(v.any(), v.description('The dataset properties list.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const DatasetFilterSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        DatasetStatusSchema,
        v.pipe(v.any(), v.description('Filter the datasets based on the dataset status.')),
      ]),
      DatasetType: v.intersect([
        DatasetTypeSchema,
        v.pipe(v.any(), v.description('Filter the datasets based on the dataset type.')),
      ]),
      CreationTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter the datasets to include datasets created after the specified time.',
          ),
        ),
      ]),
      CreationTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter the datasets to include datasets created before the specified time.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Filter the datasets based on creation time or dataset status.'),
)

export type DatasetFilter = v.InferOutput<typeof DatasetFilterSchema>

export const MaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(500),
)

export type MaxResultsInteger = v.InferOutput<typeof MaxResultsIntegerSchema>

export const ListDatasetsRequestSchema = v.partial(
  v.object({
    FlywheelArn: v.intersect([
      ComprehendFlywheelArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel.')),
    ]),
    Filter: v.intersect([
      DatasetFilterSchema,
      v.pipe(v.any(), v.description('Filters the datasets to be returned in the response.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Maximum number of results to return in a response. The default is 100.'),
      ),
    ]),
  }),
)

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const InvalidFilterExceptionSchema = v.any()

export type InvalidFilterException = v.InferOutput<typeof InvalidFilterExceptionSchema>

export const DocumentClassificationJobPropertiesListSchema = v.array(
  DocumentClassificationJobPropertiesSchema,
)

export type DocumentClassificationJobPropertiesList = v.InferOutput<
  typeof DocumentClassificationJobPropertiesListSchema
>

export const ListDocumentClassificationJobsResponseSchema = v.partial(
  v.object({
    DocumentClassificationJobPropertiesList: v.intersect([
      DocumentClassificationJobPropertiesListSchema,
      v.pipe(v.any(), v.description('A list containing the properties of each job returned.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListDocumentClassificationJobsResponse = v.InferOutput<
  typeof ListDocumentClassificationJobsResponseSchema
>

export const DocumentClassificationJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of document classification jobs. For more information, see the operation. You can provide only one filter parameter in each request.',
  ),
)

export type DocumentClassificationJobFilter = v.InferOutput<
  typeof DocumentClassificationJobFilterSchema
>

export const ListDocumentClassificationJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      DocumentClassificationJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListDocumentClassificationJobsRequest = v.InferOutput<
  typeof ListDocumentClassificationJobsRequestSchema
>

export const DocumentClassifierSummarySchema = v.pipe(
  v.partial(
    v.object({
      DocumentClassifierName: v.intersect([
        ComprehendArnNameSchema,
        v.pipe(v.any(), v.description('The name that you assigned the document classifier.')),
      ]),
      NumberOfVersions: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of versions you created.')),
      ]),
      LatestVersionCreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the latest document classifier version was submitted for processing.',
          ),
        ),
      ]),
      LatestVersionName: v.intersect([
        VersionNameSchema,
        v.pipe(
          v.any(),
          v.description('The version name you assigned to the latest document classifier version.'),
        ),
      ]),
      LatestVersionStatus: v.intersect([
        ModelStatusSchema,
        v.pipe(
          v.any(),
          v.description('Provides the status of the latest document classifier version.'),
        ),
      ]),
    }),
  ),
  v.description('Describes information about a document classifier and its versions.'),
)

export type DocumentClassifierSummary = v.InferOutput<typeof DocumentClassifierSummarySchema>

export const DocumentClassifierSummariesListSchema = v.array(DocumentClassifierSummarySchema)

export type DocumentClassifierSummariesList = v.InferOutput<
  typeof DocumentClassifierSummariesListSchema
>

export const ListDocumentClassifierSummariesResponseSchema = v.partial(
  v.object({
    DocumentClassifierSummariesList: v.intersect([
      DocumentClassifierSummariesListSchema,
      v.pipe(v.any(), v.description('The list of summaries of document classifiers.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListDocumentClassifierSummariesResponse = v.InferOutput<
  typeof ListDocumentClassifierSummariesResponseSchema
>

export const ListDocumentClassifierSummariesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return on each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListDocumentClassifierSummariesRequest = v.InferOutput<
  typeof ListDocumentClassifierSummariesRequestSchema
>

export const DocumentClassifierPropertiesListSchema = v.array(DocumentClassifierPropertiesSchema)

export type DocumentClassifierPropertiesList = v.InferOutput<
  typeof DocumentClassifierPropertiesListSchema
>

export const ListDocumentClassifiersResponseSchema = v.partial(
  v.object({
    DocumentClassifierPropertiesList: v.intersect([
      DocumentClassifierPropertiesListSchema,
      v.pipe(v.any(), v.description('A list containing the properties of each job returned.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListDocumentClassifiersResponse = v.InferOutput<
  typeof ListDocumentClassifiersResponseSchema
>

export const DocumentClassifierFilterSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        ModelStatusSchema,
        v.pipe(v.any(), v.description('Filters the list of classifiers based on status.')),
      ]),
      DocumentClassifierName: v.intersect([
        ComprehendArnNameSchema,
        v.pipe(v.any(), v.description('The name that you assigned to the document classifier')),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted before the specified time. Classifiers are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted after the specified time. Classifiers are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of document classifiers. You can only specify one filtering parameter in a request. For more information, see the <code>ListDocumentClassifiers</code> operation.',
  ),
)

export type DocumentClassifierFilter = v.InferOutput<typeof DocumentClassifierFilterSchema>

export const ListDocumentClassifiersRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      DocumentClassifierFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListDocumentClassifiersRequest = v.InferOutput<
  typeof ListDocumentClassifiersRequestSchema
>

export const DominantLanguageDetectionJobPropertiesListSchema = v.array(
  DominantLanguageDetectionJobPropertiesSchema,
)

export type DominantLanguageDetectionJobPropertiesList = v.InferOutput<
  typeof DominantLanguageDetectionJobPropertiesListSchema
>

export const ListDominantLanguageDetectionJobsResponseSchema = v.partial(
  v.object({
    DominantLanguageDetectionJobPropertiesList: v.intersect([
      DominantLanguageDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListDominantLanguageDetectionJobsResponse = v.InferOutput<
  typeof ListDominantLanguageDetectionJobsResponseSchema
>

export const DominantLanguageDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  ),
)

export type DominantLanguageDetectionJobFilter = v.InferOutput<
  typeof DominantLanguageDetectionJobFilterSchema
>

export const ListDominantLanguageDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      DominantLanguageDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListDominantLanguageDetectionJobsRequest = v.InferOutput<
  typeof ListDominantLanguageDetectionJobsRequestSchema
>

export const EndpointPropertiesListSchema = v.array(EndpointPropertiesSchema)

export type EndpointPropertiesList = v.InferOutput<typeof EndpointPropertiesListSchema>

export const ListEndpointsResponseSchema = v.partial(
  v.object({
    EndpointPropertiesList: v.intersect([
      EndpointPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Displays a list of endpoint properties being retrieved by the service in response to the request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListEndpointsResponse = v.InferOutput<typeof ListEndpointsResponseSchema>

export const EndpointFilterSchema = v.pipe(
  v.partial(
    v.object({
      ModelArn: v.intersect([
        ComprehendModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
          ),
        ),
      ]),
      Status: v.intersect([
        EndpointStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the status of the endpoint being returned. Possible values are: Creating, Ready, Updating, Deleting, Failed.',
          ),
        ),
      ]),
      CreationTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a date before which the returned endpoint or endpoints were created.',
          ),
        ),
      ]),
      CreationTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a date after which the returned endpoint or endpoints were created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The filter used to determine which endpoints are returned. You can filter jobs on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
  ),
)

export type EndpointFilter = v.InferOutput<typeof EndpointFilterSchema>

export const ListEndpointsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      EndpointFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListEndpointsRequest = v.InferOutput<typeof ListEndpointsRequestSchema>

export const EntitiesDetectionJobPropertiesListSchema = v.array(
  EntitiesDetectionJobPropertiesSchema,
)

export type EntitiesDetectionJobPropertiesList = v.InferOutput<
  typeof EntitiesDetectionJobPropertiesListSchema
>

export const ListEntitiesDetectionJobsResponseSchema = v.partial(
  v.object({
    EntitiesDetectionJobPropertiesList: v.intersect([
      EntitiesDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListEntitiesDetectionJobsResponse = v.InferOutput<
  typeof ListEntitiesDetectionJobsResponseSchema
>

export const EntitiesDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  ),
)

export type EntitiesDetectionJobFilter = v.InferOutput<typeof EntitiesDetectionJobFilterSchema>

export const ListEntitiesDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      EntitiesDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListEntitiesDetectionJobsRequest = v.InferOutput<
  typeof ListEntitiesDetectionJobsRequestSchema
>

export const EntityRecognizerSummarySchema = v.pipe(
  v.partial(
    v.object({
      RecognizerName: v.intersect([
        ComprehendArnNameSchema,
        v.pipe(v.any(), v.description(' The name that you assigned the entity recognizer.')),
      ]),
      NumberOfVersions: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description(' The number of versions you created.')),
      ]),
      LatestVersionCreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The time that the latest entity recognizer version was submitted for processing.',
          ),
        ),
      ]),
      LatestVersionName: v.intersect([
        VersionNameSchema,
        v.pipe(
          v.any(),
          v.description(' The version name you assigned to the latest entity recognizer version.'),
        ),
      ]),
      LatestVersionStatus: v.intersect([
        ModelStatusSchema,
        v.pipe(
          v.any(),
          v.description(' Provides the status of the latest entity recognizer version.'),
        ),
      ]),
    }),
  ),
  v.description(' Describes the information about an entity recognizer and its versions.'),
)

export type EntityRecognizerSummary = v.InferOutput<typeof EntityRecognizerSummarySchema>

export const EntityRecognizerSummariesListSchema = v.array(EntityRecognizerSummarySchema)

export type EntityRecognizerSummariesList = v.InferOutput<
  typeof EntityRecognizerSummariesListSchema
>

export const ListEntityRecognizerSummariesResponseSchema = v.partial(
  v.object({
    EntityRecognizerSummariesList: v.intersect([
      EntityRecognizerSummariesListSchema,
      v.pipe(v.any(), v.description('The list entity recognizer summaries.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListEntityRecognizerSummariesResponse = v.InferOutput<
  typeof ListEntityRecognizerSummariesResponseSchema
>

export const ListEntityRecognizerSummariesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return on each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListEntityRecognizerSummariesRequest = v.InferOutput<
  typeof ListEntityRecognizerSummariesRequestSchema
>

export const EntityRecognizerPropertiesListSchema = v.array(EntityRecognizerPropertiesSchema)

export type EntityRecognizerPropertiesList = v.InferOutput<
  typeof EntityRecognizerPropertiesListSchema
>

export const ListEntityRecognizersResponseSchema = v.partial(
  v.object({
    EntityRecognizerPropertiesList: v.intersect([
      EntityRecognizerPropertiesListSchema,
      v.pipe(v.any(), v.description('The list of properties of an entity recognizer.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListEntityRecognizersResponse = v.InferOutput<
  typeof ListEntityRecognizersResponseSchema
>

export const EntityRecognizerFilterSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        ModelStatusSchema,
        v.pipe(v.any(), v.description('The status of an entity recognizer.')),
      ]),
      RecognizerName: v.intersect([
        ComprehendArnNameSchema,
        v.pipe(v.any(), v.description('The name that you assigned the entity recognizer.')),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of entity recognizers. You can only specify one filtering parameter in a request. For more information, see the <code>ListEntityRecognizers</code> operation./&gt;',
  ),
)

export type EntityRecognizerFilter = v.InferOutput<typeof EntityRecognizerFilterSchema>

export const ListEntityRecognizersRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      EntityRecognizerFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(' The maximum number of results to return on each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListEntityRecognizersRequest = v.InferOutput<typeof ListEntityRecognizersRequestSchema>

export const EventsDetectionJobPropertiesListSchema = v.array(EventsDetectionJobPropertiesSchema)

export type EventsDetectionJobPropertiesList = v.InferOutput<
  typeof EventsDetectionJobPropertiesListSchema
>

export const ListEventsDetectionJobsResponseSchema = v.partial(
  v.object({
    EventsDetectionJobPropertiesList: v.intersect([
      EventsDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListEventsDetectionJobsResponse = v.InferOutput<
  typeof ListEventsDetectionJobsResponseSchema
>

export const EventsDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the events detection job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information for filtering a list of event detection jobs.'),
)

export type EventsDetectionJobFilter = v.InferOutput<typeof EventsDetectionJobFilterSchema>

export const ListEventsDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      EventsDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in each page.')),
    ]),
  }),
)

export type ListEventsDetectionJobsRequest = v.InferOutput<
  typeof ListEventsDetectionJobsRequestSchema
>

export const FlywheelIterationPropertiesListSchema = v.array(FlywheelIterationPropertiesSchema)

export type FlywheelIterationPropertiesList = v.InferOutput<
  typeof FlywheelIterationPropertiesListSchema
>

export const ListFlywheelIterationHistoryResponseSchema = v.partial(
  v.object({
    FlywheelIterationPropertiesList: v.intersect([
      FlywheelIterationPropertiesListSchema,
      v.pipe(v.any(), v.description('List of flywheel iteration properties')),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Next token'))]),
  }),
)

export type ListFlywheelIterationHistoryResponse = v.InferOutput<
  typeof ListFlywheelIterationHistoryResponseSchema
>

export const FlywheelIterationFilterSchema = v.pipe(
  v.partial(
    v.object({
      CreationTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter the flywheel iterations to include iterations created after the specified time.',
          ),
        ),
      ]),
      CreationTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter the flywheel iterations to include iterations created before the specified time.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Filter the flywheel iterations based on creation time.'),
)

export type FlywheelIterationFilter = v.InferOutput<typeof FlywheelIterationFilterSchema>

export const ListFlywheelIterationHistoryRequestSchema = v.object({
  FlywheelArn: v.intersect([
    ComprehendFlywheelArnSchema,
    v.pipe(v.any(), v.description('The ARN of the flywheel.')),
  ]),
  Filter: v.optional(
    v.intersect([
      FlywheelIterationFilterSchema,
      v.pipe(
        v.any(),
        v.description('Filter the flywheel iteration history based on creation time.'),
      ),
    ]),
  ),
  NextToken: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('Next token'))])),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of iteration history results to return')),
    ]),
  ),
})

export type ListFlywheelIterationHistoryRequest = v.InferOutput<
  typeof ListFlywheelIterationHistoryRequestSchema
>

export const FlywheelSummarySchema = v.pipe(
  v.partial(
    v.object({
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel')),
      ]),
      ActiveModelArn: v.intersect([
        ComprehendModelArnSchema,
        v.pipe(v.any(), v.description('ARN of the active model version for the flywheel.')),
      ]),
      DataLakeS3Uri: v.intersect([
        S3UriSchema,
        v.pipe(v.any(), v.description('Amazon S3 URI of the data lake location. ')),
      ]),
      Status: v.intersect([
        FlywheelStatusSchema,
        v.pipe(v.any(), v.description('The status of the flywheel.')),
      ]),
      ModelType: v.intersect([
        ModelTypeSchema,
        v.pipe(v.any(), v.description("Model type of the flywheel's model.")),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of the flywheel.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Creation time of the flywheel.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Last modified time for the flywheel.')),
      ]),
      LatestFlywheelIteration: v.intersect([
        FlywheelIterationIdSchema,
        v.pipe(v.any(), v.description('The most recent flywheel iteration.')),
      ]),
    }),
  ),
  v.description('Flywheel summary information.'),
)

export type FlywheelSummary = v.InferOutput<typeof FlywheelSummarySchema>

export const FlywheelSummaryListSchema = v.array(FlywheelSummarySchema)

export type FlywheelSummaryList = v.InferOutput<typeof FlywheelSummaryListSchema>

export const ListFlywheelsResponseSchema = v.partial(
  v.object({
    FlywheelSummaryList: v.intersect([
      FlywheelSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of flywheel properties retrieved by the service in response to the request. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListFlywheelsResponse = v.InferOutput<typeof ListFlywheelsResponseSchema>

export const FlywheelFilterSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        FlywheelStatusSchema,
        v.pipe(v.any(), v.description('Filter the flywheels based on the flywheel status.')),
      ]),
      CreationTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter the flywheels to include flywheels created after the specified time.',
          ),
        ),
      ]),
      CreationTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filter the flywheels to include flywheels created before the specified time.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Filter the flywheels based on creation time or flywheel status.'),
)

export type FlywheelFilter = v.InferOutput<typeof FlywheelFilterSchema>

export const ListFlywheelsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      FlywheelFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Maximum number of results to return in a response. The default is 100.'),
      ),
    ]),
  }),
)

export type ListFlywheelsRequest = v.InferOutput<typeof ListFlywheelsRequestSchema>

export const KeyPhrasesDetectionJobPropertiesListSchema = v.array(
  KeyPhrasesDetectionJobPropertiesSchema,
)

export type KeyPhrasesDetectionJobPropertiesList = v.InferOutput<
  typeof KeyPhrasesDetectionJobPropertiesListSchema
>

export const ListKeyPhrasesDetectionJobsResponseSchema = v.partial(
  v.object({
    KeyPhrasesDetectionJobPropertiesList: v.intersect([
      KeyPhrasesDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListKeyPhrasesDetectionJobsResponse = v.InferOutput<
  typeof ListKeyPhrasesDetectionJobsResponseSchema
>

export const KeyPhrasesDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  ),
)

export type KeyPhrasesDetectionJobFilter = v.InferOutput<typeof KeyPhrasesDetectionJobFilterSchema>

export const ListKeyPhrasesDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      KeyPhrasesDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListKeyPhrasesDetectionJobsRequest = v.InferOutput<
  typeof ListKeyPhrasesDetectionJobsRequestSchema
>

export const PiiEntitiesDetectionJobPropertiesListSchema = v.array(
  PiiEntitiesDetectionJobPropertiesSchema,
)

export type PiiEntitiesDetectionJobPropertiesList = v.InferOutput<
  typeof PiiEntitiesDetectionJobPropertiesListSchema
>

export const ListPiiEntitiesDetectionJobsResponseSchema = v.partial(
  v.object({
    PiiEntitiesDetectionJobPropertiesList: v.intersect([
      PiiEntitiesDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListPiiEntitiesDetectionJobsResponse = v.InferOutput<
  typeof ListPiiEntitiesDetectionJobsResponseSchema
>

export const PiiEntitiesDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information for filtering a list of PII entity detection jobs.'),
)

export type PiiEntitiesDetectionJobFilter = v.InferOutput<
  typeof PiiEntitiesDetectionJobFilterSchema
>

export const ListPiiEntitiesDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      PiiEntitiesDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in each page.')),
    ]),
  }),
)

export type ListPiiEntitiesDetectionJobsRequest = v.InferOutput<
  typeof ListPiiEntitiesDetectionJobsRequestSchema
>

export const SentimentDetectionJobPropertiesListSchema = v.array(
  SentimentDetectionJobPropertiesSchema,
)

export type SentimentDetectionJobPropertiesList = v.InferOutput<
  typeof SentimentDetectionJobPropertiesListSchema
>

export const ListSentimentDetectionJobsResponseSchema = v.partial(
  v.object({
    SentimentDetectionJobPropertiesList: v.intersect([
      SentimentDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListSentimentDetectionJobsResponse = v.InferOutput<
  typeof ListSentimentDetectionJobsResponseSchema
>

export const SentimentDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  ),
)

export type SentimentDetectionJobFilter = v.InferOutput<typeof SentimentDetectionJobFilterSchema>

export const ListSentimentDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      SentimentDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListSentimentDetectionJobsRequest = v.InferOutput<
  typeof ListSentimentDetectionJobsRequestSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    ResourceArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags associated with the Amazon Comprehend resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ComprehendArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying. ',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TargetedSentimentDetectionJobPropertiesListSchema = v.array(
  TargetedSentimentDetectionJobPropertiesSchema,
)

export type TargetedSentimentDetectionJobPropertiesList = v.InferOutput<
  typeof TargetedSentimentDetectionJobPropertiesListSchema
>

export const ListTargetedSentimentDetectionJobsResponseSchema = v.partial(
  v.object({
    TargetedSentimentDetectionJobPropertiesList: v.intersect([
      TargetedSentimentDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListTargetedSentimentDetectionJobsResponse = v.InferOutput<
  typeof ListTargetedSentimentDetectionJobsResponseSchema
>

export const TargetedSentimentDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the <code>ListTargetedSentimentDetectionJobs</code> operation.',
  ),
)

export type TargetedSentimentDetectionJobFilter = v.InferOutput<
  typeof TargetedSentimentDetectionJobFilterSchema
>

export const ListTargetedSentimentDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      TargetedSentimentDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListTargetedSentimentDetectionJobsRequest = v.InferOutput<
  typeof ListTargetedSentimentDetectionJobsRequestSchema
>

export const TopicsDetectionJobPropertiesListSchema = v.array(TopicsDetectionJobPropertiesSchema)

export type TopicsDetectionJobPropertiesList = v.InferOutput<
  typeof TopicsDetectionJobPropertiesListSchema
>

export const ListTopicsDetectionJobsResponseSchema = v.partial(
  v.object({
    TopicsDetectionJobPropertiesList: v.intersect([
      TopicsDetectionJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListTopicsDetectionJobsResponse = v.InferOutput<
  typeof ListTopicsDetectionJobsResponseSchema
>

export const TopicsDetectionJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([JobNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of topic detection jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering topic detection jobs. For more information, see .',
  ),
)

export type TopicsDetectionJobFilter = v.InferOutput<typeof TopicsDetectionJobFilterSchema>

export const ListTopicsDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      TopicsDetectionJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListTopicsDetectionJobsRequest = v.InferOutput<
  typeof ListTopicsDetectionJobsRequestSchema
>

export const PutResourcePolicyResponseSchema = v.partial(
  v.object({
    PolicyRevisionId: v.intersect([
      PolicyRevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
        ),
      ),
    ]),
  }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ComprehendModelArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the custom model to attach the policy to.'),
    ),
  ]),
  ResourcePolicy: v.intersect([
    PolicySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The JSON resource-based policy to attach to your custom model. Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
      ),
    ),
  ]),
  PolicyRevisionId: v.optional(
    v.intersect([
      PolicyRevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The revision ID that Amazon Comprehend assigned to the policy that you are updating. If you are creating a new policy that has no prior version, don't use this parameter. Amazon Comprehend creates the revision ID for you.",
        ),
      ),
    ]),
  ),
})

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const StartDocumentClassificationJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeDocumentClassificationJob</code> operation.',
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the job:</p> <ul> <li> <p>SUBMITTED - The job has been received and queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. For details, use the <code>DescribeDocumentClassificationJob</code> operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
        ),
      ),
    ]),
    DocumentClassifierArn: v.intersect([
      DocumentClassifierArnSchema,
      v.pipe(v.any(), v.description('The ARN of the custom classification model.')),
    ]),
  }),
)

export type StartDocumentClassificationJobResponse = v.InferOutput<
  typeof StartDocumentClassificationJobResponseSchema
>

export const StartDocumentClassificationJobRequestSchema = v.object({
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  DocumentClassifierArn: v.optional(
    v.intersect([
      DocumentClassifierArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the document classifier to use to process the job.',
        ),
      ),
    ]),
  ),
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        ),
      ),
    ]),
  ),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the document classification job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
  FlywheelArn: v.optional(
    v.intersect([
      ComprehendFlywheelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
        ),
      ),
    ]),
  ),
})

export type StartDocumentClassificationJobRequest = v.InferOutput<
  typeof StartDocumentClassificationJobRequestSchema
>

export const StartDominantLanguageDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type StartDominantLanguageDetectionJobResponse = v.InferOutput<
  typeof StartDominantLanguageDetectionJobResponseSchema
>

export const StartDominantLanguageDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('An identifier for the job.'))]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        ),
      ),
    ]),
  ),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the dominant language detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type StartDominantLanguageDetectionJobRequest = v.InferOutput<
  typeof StartDominantLanguageDetectionJobRequestSchema
>

export const StartEntitiesDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of job, use this identifier with the operation.',
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
        ),
      ),
    ]),
    EntityRecognizerArn: v.intersect([
      EntityRecognizerArnSchema,
      v.pipe(v.any(), v.description('The ARN of the custom entity recognition model.')),
    ]),
  }),
)

export type StartEntitiesDetectionJobResponse = v.InferOutput<
  typeof StartEntitiesDetectionJobResponseSchema
>

export const StartEntitiesDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  EntityRecognizerArn: v.optional(
    v.intersect([
      EntityRecognizerArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the specific entity recognizer to be used by the <code>StartEntitiesDetectionJob</code>. This ARN is optional and is only used for a custom entity recognition job.',
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. All documents must be in the same language. You can specify any of the languages supported by Amazon Comprehend. If custom entities recognition is used, this parameter is ignored and the language used for training the model is used instead.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
  FlywheelArn: v.optional(
    v.intersect([
      ComprehendFlywheelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
        ),
      ),
    ]),
  ),
})

export type StartEntitiesDetectionJobRequest = v.InferOutput<
  typeof StartEntitiesDetectionJobRequestSchema
>

export const StartEventsDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The status of the events detection job.')),
    ]),
  }),
)

export type StartEventsDetectionJobResponse = v.InferOutput<
  typeof StartEventsDetectionJobResponseSchema
>

export const StartEventsDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([
      JobNameSchema,
      v.pipe(v.any(), v.description('The identifier of the events detection job.')),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(v.any(), v.description('The language code of the input documents.')),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  TargetEventTypes: v.intersect([
    TargetEventTypesSchema,
    v.pipe(v.any(), v.description('The types of events to detect in the input documents.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the events detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type StartEventsDetectionJobRequest = v.InferOutput<
  typeof StartEventsDetectionJobRequestSchema
>

export const StartFlywheelIterationResponseSchema = v.partial(
  v.object({
    FlywheelArn: v.intersect([ComprehendFlywheelArnSchema, v.pipe(v.any(), v.description('<p/>'))]),
    FlywheelIterationId: v.intersect([
      FlywheelIterationIdSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
  }),
)

export type StartFlywheelIterationResponse = v.InferOutput<
  typeof StartFlywheelIterationResponseSchema
>

export const StartFlywheelIterationRequestSchema = v.object({
  FlywheelArn: v.intersect([
    ComprehendFlywheelArnSchema,
    v.pipe(v.any(), v.description('The ARN of the flywheel.')),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
})

export type StartFlywheelIterationRequest = v.InferOutput<
  typeof StartFlywheelIterationRequestSchema
>

export const StartKeyPhrasesDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the key phrase detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type StartKeyPhrasesDetectionJobResponse = v.InferOutput<
  typeof StartKeyPhrasesDetectionJobResponseSchema
>

export const StartKeyPhrasesDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the key phrases detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type StartKeyPhrasesDetectionJobRequest = v.InferOutput<
  typeof StartKeyPhrasesDetectionJobRequestSchema
>

export const StartPiiEntitiesDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The identifier generated for the job.')),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the PII entity detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The status of the job.')),
    ]),
  }),
)

export type StartPiiEntitiesDetectionJobResponse = v.InferOutput<
  typeof StartPiiEntitiesDetectionJobResponseSchema
>

export const StartPiiEntitiesDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(v.any(), v.description('The input properties for a PII entities detection job.')),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'Provides conﬁguration parameters for the output of PII entity detection jobs.',
      ),
    ),
  ]),
  Mode: v.intersect([
    PiiEntitiesDetectionModeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
      ),
    ),
  ]),
  RedactionConfig: v.optional(
    v.intersect([
      RedactionConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
        ),
      ),
    ]),
  ),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. Currently, English is the only valid language.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the PII entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type StartPiiEntitiesDetectionJobRequest = v.InferOutput<
  typeof StartPiiEntitiesDetectionJobRequestSchema
>

export const StartSentimentDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type StartSentimentDetectionJobResponse = v.InferOutput<
  typeof StartSentimentDetectionJobResponseSchema
>

export const StartSentimentDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files. ')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type StartSentimentDetectionJobRequest = v.InferOutput<
  typeof StartSentimentDetectionJobRequestSchema
>

export const StartTargetedSentimentDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeTargetedSentimentDetectionJob</code> operation.',
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTargetedSentimentDetectionJob</code> operation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type StartTargetedSentimentDetectionJobResponse = v.InferOutput<
  typeof StartTargetedSentimentDetectionJobResponseSchema
>

export const StartTargetedSentimentDetectionJobRequestSchema = v.object({
  InputDataConfig: InputDataConfigSchema,
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files. ')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions.html#auth-role-permissions">Role-based permissions</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. Currently, English is the only supported language.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        ),
      ),
    ]),
  ),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(VpcConfigSchema),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the targeted sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type StartTargetedSentimentDetectionJobRequest = v.InferOutput<
  typeof StartTargetedSentimentDetectionJobRequestSchema
>

export const StartTopicsDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeTopicDetectionJob</code> operation.',
        ),
      ),
    ]),
    JobArn: v.intersect([
      ComprehendArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the job: </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTopicDetectionJob</code> operation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type StartTopicsDetectionJobResponse = v.InferOutput<
  typeof StartTopicsDetectionJobResponseSchema
>

export const NumberOfTopicsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type NumberOfTopicsInteger = v.InferOutput<typeof NumberOfTopicsIntegerSchema>

export const StartTopicsDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies where to send the output files. The output is a compressed archive with two files, <code>topic-terms.csv</code> that lists the terms associated with each topic, and <code>doc-topics.csv</code> that lists the documents associated with each topic',
      ),
    ),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  NumberOfTopics: v.optional(
    v.intersect([
      NumberOfTopicsIntegerSchema,
      v.pipe(v.any(), v.description('The number of topics to detect.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        ),
      ),
    ]),
  ),
  VolumeKmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to associate with the topics detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        ),
      ),
    ]),
  ),
})

export type StartTopicsDetectionJobRequest = v.InferOutput<
  typeof StartTopicsDetectionJobRequestSchema
>

export const StopDominantLanguageDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the dominant language detection job to stop.'),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopDominantLanguageDetectionJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StopDominantLanguageDetectionJobResponse = v.InferOutput<
  typeof StopDominantLanguageDetectionJobResponseSchema
>

export const StopDominantLanguageDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the dominant language detection job to stop.'),
    ),
  ]),
})

export type StopDominantLanguageDetectionJobRequest = v.InferOutput<
  typeof StopDominantLanguageDetectionJobRequestSchema
>

export const StopEntitiesDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The identifier of the entities detection job to stop.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopEntitiesDetectionJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StopEntitiesDetectionJobResponse = v.InferOutput<
  typeof StopEntitiesDetectionJobResponseSchema
>

export const StopEntitiesDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the entities detection job to stop.')),
  ]),
})

export type StopEntitiesDetectionJobRequest = v.InferOutput<
  typeof StopEntitiesDetectionJobRequestSchema
>

export const StopEventsDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The identifier of the events detection job to stop.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The status of the events detection job.')),
    ]),
  }),
)

export type StopEventsDetectionJobResponse = v.InferOutput<
  typeof StopEventsDetectionJobResponseSchema
>

export const StopEventsDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the events detection job to stop.')),
  ]),
})

export type StopEventsDetectionJobRequest = v.InferOutput<
  typeof StopEventsDetectionJobRequestSchema
>

export const StopKeyPhrasesDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The identifier of the key phrases detection job to stop.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopKeyPhrasesDetectionJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StopKeyPhrasesDetectionJobResponse = v.InferOutput<
  typeof StopKeyPhrasesDetectionJobResponseSchema
>

export const StopKeyPhrasesDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the key phrases detection job to stop.')),
  ]),
})

export type StopKeyPhrasesDetectionJobRequest = v.InferOutput<
  typeof StopKeyPhrasesDetectionJobRequestSchema
>

export const StopPiiEntitiesDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The identifier of the PII entities detection job to stop.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The status of the PII entities detection job.')),
    ]),
  }),
)

export type StopPiiEntitiesDetectionJobResponse = v.InferOutput<
  typeof StopPiiEntitiesDetectionJobResponseSchema
>

export const StopPiiEntitiesDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the PII entities detection job to stop.')),
  ]),
})

export type StopPiiEntitiesDetectionJobRequest = v.InferOutput<
  typeof StopPiiEntitiesDetectionJobRequestSchema
>

export const StopSentimentDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The identifier of the sentiment detection job to stop.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StopSentimentDetectionJobResponse = v.InferOutput<
  typeof StopSentimentDetectionJobResponseSchema
>

export const StopSentimentDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the sentiment detection job to stop.')),
  ]),
})

export type StopSentimentDetectionJobRequest = v.InferOutput<
  typeof StopSentimentDetectionJobRequestSchema
>

export const StopTargetedSentimentDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the targeted sentiment detection job to stop.'),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StopTargetedSentimentDetectionJobResponse = v.InferOutput<
  typeof StopTargetedSentimentDetectionJobResponseSchema
>

export const StopTargetedSentimentDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the targeted sentiment detection job to stop.'),
    ),
  ]),
})

export type StopTargetedSentimentDetectionJobRequest = v.InferOutput<
  typeof StopTargetedSentimentDetectionJobRequestSchema
>

export const StopTrainingDocumentClassifierResponseSchema = v.partial(v.object({}))

export type StopTrainingDocumentClassifierResponse = v.InferOutput<
  typeof StopTrainingDocumentClassifierResponseSchema
>

export const StopTrainingDocumentClassifierRequestSchema = v.object({
  DocumentClassifierArn: v.intersect([
    DocumentClassifierArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) that identifies the document classifier currently being trained.',
      ),
    ),
  ]),
})

export type StopTrainingDocumentClassifierRequest = v.InferOutput<
  typeof StopTrainingDocumentClassifierRequestSchema
>

export const StopTrainingEntityRecognizerResponseSchema = v.partial(v.object({}))

export type StopTrainingEntityRecognizerResponse = v.InferOutput<
  typeof StopTrainingEntityRecognizerResponseSchema
>

export const StopTrainingEntityRecognizerRequestSchema = v.object({
  EntityRecognizerArn: v.intersect([
    EntityRecognizerArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) that identifies the entity recognizer currently being trained.',
      ),
    ),
  ]),
})

export type StopTrainingEntityRecognizerRequest = v.InferOutput<
  typeof StopTrainingEntityRecognizerRequestSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ComprehendArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource to which you want to associate the tags. ',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Tags being associated with a specific Amazon Comprehend resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource. ',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ComprehendArnSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The Amazon Resource Name (ARN) of the given Amazon Comprehend resource from which you want to remove the tags. ',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The initial part of a key-value pair that forms a tag being removed from a given resource. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. Keys must be unique and cannot be duplicated for a particular resource. ',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const TooManyTagKeysExceptionSchema = v.any()

export type TooManyTagKeysException = v.InferOutput<typeof TooManyTagKeysExceptionSchema>

export const UpdateEndpointResponseSchema = v.partial(
  v.object({
    DesiredModelArn: v.intersect([
      ComprehendModelArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the new model.')),
    ]),
  }),
)

export type UpdateEndpointResponse = v.InferOutput<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointRequestSchema = v.object({
  EndpointArn: v.intersect([
    ComprehendEndpointArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Number (ARN) of the endpoint being updated.'),
    ),
  ]),
  DesiredModelArn: v.optional(
    v.intersect([
      ComprehendModelArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the new model to use when updating an existing endpoint.'),
      ),
    ]),
  ),
  DesiredInferenceUnits: v.optional(
    v.intersect([
      InferenceUnitsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
        ),
      ),
    ]),
  ),
  DesiredDataAccessRoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Data access role ARN to use in case the new model is encrypted with a customer CMK.',
        ),
      ),
    ]),
  ),
  FlywheelArn: v.optional(
    v.intersect([
      ComprehendFlywheelArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel')),
    ]),
  ),
})

export type UpdateEndpointRequest = v.InferOutput<typeof UpdateEndpointRequestSchema>

export const UpdateFlywheelResponseSchema = v.partial(
  v.object({
    FlywheelProperties: v.intersect([
      FlywheelPropertiesSchema,
      v.pipe(v.any(), v.description('The flywheel properties.')),
    ]),
  }),
)

export type UpdateFlywheelResponse = v.InferOutput<typeof UpdateFlywheelResponseSchema>

export const UpdateDataSecurityConfigSchema = v.pipe(
  v.partial(
    v.object({
      ModelKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VolumeKmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description('ID for the KMS key that Amazon Comprehend uses to encrypt the volume.'),
        ),
      ]),
      VpcConfig: VpcConfigSchema,
    }),
  ),
  v.description('Data security configuration.'),
)

export type UpdateDataSecurityConfig = v.InferOutput<typeof UpdateDataSecurityConfigSchema>

export const UpdateFlywheelRequestSchema = v.object({
  FlywheelArn: v.intersect([
    ComprehendFlywheelArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel to update.')),
  ]),
  ActiveModelArn: v.optional(
    v.intersect([
      ComprehendModelArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Number (ARN) of the active model version.'),
      ),
    ]),
  ),
  DataAccessRoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
        ),
      ),
    ]),
  ),
  DataSecurityConfig: v.optional(
    v.intersect([
      UpdateDataSecurityConfigSchema,
      v.pipe(v.any(), v.description('Flywheel data security configuration.')),
    ]),
  ),
})

export type UpdateFlywheelRequest = v.InferOutput<typeof UpdateFlywheelRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetComprehend20171127BatchDetectDominantLanguageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.BatchDetectDominantLanguage'),
  }),
  json: BatchDetectDominantLanguageRequestSchema,
  response: BatchDetectDominantLanguageResponseSchema,
})

export const postXAmzTargetComprehend20171127BatchDetectEntitiesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.BatchDetectEntities'),
  }),
  json: BatchDetectEntitiesRequestSchema,
  response: BatchDetectEntitiesResponseSchema,
})

export const postXAmzTargetComprehend20171127BatchDetectKeyPhrasesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.BatchDetectKeyPhrases'),
  }),
  json: BatchDetectKeyPhrasesRequestSchema,
  response: BatchDetectKeyPhrasesResponseSchema,
})

export const postXAmzTargetComprehend20171127BatchDetectSentimentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.BatchDetectSentiment'),
  }),
  json: BatchDetectSentimentRequestSchema,
  response: BatchDetectSentimentResponseSchema,
})

export const postXAmzTargetComprehend20171127BatchDetectSyntaxHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.BatchDetectSyntax'),
  }),
  json: BatchDetectSyntaxRequestSchema,
  response: BatchDetectSyntaxResponseSchema,
})

export const postXAmzTargetComprehend20171127BatchDetectTargetedSentimentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.BatchDetectTargetedSentiment'),
  }),
  json: BatchDetectTargetedSentimentRequestSchema,
  response: BatchDetectTargetedSentimentResponseSchema,
})

export const postXAmzTargetComprehend20171127ClassifyDocumentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ClassifyDocument'),
  }),
  json: ClassifyDocumentRequestSchema,
  response: ClassifyDocumentResponseSchema,
})

export const postXAmzTargetComprehend20171127ContainsPiiEntitiesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ContainsPiiEntities'),
  }),
  json: ContainsPiiEntitiesRequestSchema,
  response: ContainsPiiEntitiesResponseSchema,
})

export const postXAmzTargetComprehend20171127CreateDatasetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.CreateDataset'),
  }),
  json: CreateDatasetRequestSchema,
  response: CreateDatasetResponseSchema,
})

export const postXAmzTargetComprehend20171127CreateDocumentClassifierHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.CreateDocumentClassifier'),
  }),
  json: CreateDocumentClassifierRequestSchema,
  response: CreateDocumentClassifierResponseSchema,
})

export const postXAmzTargetComprehend20171127CreateEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.CreateEndpoint'),
  }),
  json: CreateEndpointRequestSchema,
  response: CreateEndpointResponseSchema,
})

export const postXAmzTargetComprehend20171127CreateEntityRecognizerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.CreateEntityRecognizer'),
  }),
  json: CreateEntityRecognizerRequestSchema,
  response: CreateEntityRecognizerResponseSchema,
})

export const postXAmzTargetComprehend20171127CreateFlywheelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.CreateFlywheel'),
  }),
  json: CreateFlywheelRequestSchema,
  response: CreateFlywheelResponseSchema,
})

export const postXAmzTargetComprehend20171127DeleteDocumentClassifierHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DeleteDocumentClassifier'),
  }),
  json: DeleteDocumentClassifierRequestSchema,
  response: DeleteDocumentClassifierResponseSchema,
})

export const postXAmzTargetComprehend20171127DeleteEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DeleteEndpoint'),
  }),
  json: DeleteEndpointRequestSchema,
  response: DeleteEndpointResponseSchema,
})

export const postXAmzTargetComprehend20171127DeleteEntityRecognizerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DeleteEntityRecognizer'),
  }),
  json: DeleteEntityRecognizerRequestSchema,
  response: DeleteEntityRecognizerResponseSchema,
})

export const postXAmzTargetComprehend20171127DeleteFlywheelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DeleteFlywheel'),
  }),
  json: DeleteFlywheelRequestSchema,
  response: DeleteFlywheelResponseSchema,
})

export const postXAmzTargetComprehend20171127DeleteResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
  response: DeleteResourcePolicyResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeDatasetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeDataset'),
  }),
  json: DescribeDatasetRequestSchema,
  response: DescribeDatasetResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeDocumentClassificationJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.DescribeDocumentClassificationJob'),
    }),
    json: DescribeDocumentClassificationJobRequestSchema,
    response: DescribeDocumentClassificationJobResponseSchema,
  })

export const postXAmzTargetComprehend20171127DescribeDocumentClassifierHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeDocumentClassifier'),
  }),
  json: DescribeDocumentClassifierRequestSchema,
  response: DescribeDocumentClassifierResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.DescribeDominantLanguageDetectionJob'),
    }),
    json: DescribeDominantLanguageDetectionJobRequestSchema,
    response: DescribeDominantLanguageDetectionJobResponseSchema,
  })

export const postXAmzTargetComprehend20171127DescribeEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeEndpoint'),
  }),
  json: DescribeEndpointRequestSchema,
  response: DescribeEndpointResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeEntitiesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeEntitiesDetectionJob'),
  }),
  json: DescribeEntitiesDetectionJobRequestSchema,
  response: DescribeEntitiesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeEntityRecognizerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeEntityRecognizer'),
  }),
  json: DescribeEntityRecognizerRequestSchema,
  response: DescribeEntityRecognizerResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeEventsDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeEventsDetectionJob'),
  }),
  json: DescribeEventsDetectionJobRequestSchema,
  response: DescribeEventsDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeFlywheelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeFlywheel'),
  }),
  json: DescribeFlywheelRequestSchema,
  response: DescribeFlywheelResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeFlywheelIterationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeFlywheelIteration'),
  }),
  json: DescribeFlywheelIterationRequestSchema,
  response: DescribeFlywheelIterationResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeKeyPhrasesDetectionJob'),
  }),
  json: DescribeKeyPhrasesDetectionJobRequestSchema,
  response: DescribeKeyPhrasesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.DescribePiiEntitiesDetectionJob'),
    }),
    json: DescribePiiEntitiesDetectionJobRequestSchema,
    response: DescribePiiEntitiesDetectionJobResponseSchema,
  },
)

export const postXAmzTargetComprehend20171127DescribeResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeResourcePolicy'),
  }),
  json: DescribeResourcePolicyRequestSchema,
  response: DescribeResourcePolicyResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeSentimentDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeSentimentDetectionJob'),
  }),
  json: DescribeSentimentDetectionJobRequestSchema,
  response: DescribeSentimentDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.DescribeTargetedSentimentDetectionJob'),
    }),
    json: DescribeTargetedSentimentDetectionJobRequestSchema,
    response: DescribeTargetedSentimentDetectionJobResponseSchema,
  })

export const postXAmzTargetComprehend20171127DescribeTopicsDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DescribeTopicsDetectionJob'),
  }),
  json: DescribeTopicsDetectionJobRequestSchema,
  response: DescribeTopicsDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127DetectDominantLanguageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DetectDominantLanguage'),
  }),
  json: DetectDominantLanguageRequestSchema,
  response: DetectDominantLanguageResponseSchema,
})

export const postXAmzTargetComprehend20171127DetectEntitiesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DetectEntities'),
  }),
  json: DetectEntitiesRequestSchema,
  response: DetectEntitiesResponseSchema,
})

export const postXAmzTargetComprehend20171127DetectKeyPhrasesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DetectKeyPhrases'),
  }),
  json: DetectKeyPhrasesRequestSchema,
  response: DetectKeyPhrasesResponseSchema,
})

export const postXAmzTargetComprehend20171127DetectPiiEntitiesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DetectPiiEntities'),
  }),
  json: DetectPiiEntitiesRequestSchema,
  response: DetectPiiEntitiesResponseSchema,
})

export const postXAmzTargetComprehend20171127DetectSentimentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DetectSentiment'),
  }),
  json: DetectSentimentRequestSchema,
  response: DetectSentimentResponseSchema,
})

export const postXAmzTargetComprehend20171127DetectSyntaxHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DetectSyntax'),
  }),
  json: DetectSyntaxRequestSchema,
  response: DetectSyntaxResponseSchema,
})

export const postXAmzTargetComprehend20171127DetectTargetedSentimentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.DetectTargetedSentiment'),
  }),
  json: DetectTargetedSentimentRequestSchema,
  response: DetectTargetedSentimentResponseSchema,
})

export const postXAmzTargetComprehend20171127ImportModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ImportModel'),
  }),
  json: ImportModelRequestSchema,
  response: ImportModelResponseSchema,
})

export const postXAmzTargetComprehend20171127ListDatasetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListDatasets'),
  }),
  json: ListDatasetsRequestSchema,
  response: ListDatasetsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListDocumentClassificationJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListDocumentClassificationJobs'),
  }),
  json: ListDocumentClassificationJobsRequestSchema,
  response: ListDocumentClassificationJobsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListDocumentClassifierSummariesHandler = defineHandler(
  {
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.ListDocumentClassifierSummaries'),
    }),
    json: ListDocumentClassifierSummariesRequestSchema,
    response: ListDocumentClassifierSummariesResponseSchema,
  },
)

export const postXAmzTargetComprehend20171127ListDocumentClassifiersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListDocumentClassifiers'),
  }),
  json: ListDocumentClassifiersRequestSchema,
  response: ListDocumentClassifiersResponseSchema,
})

export const postXAmzTargetComprehend20171127ListDominantLanguageDetectionJobsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.ListDominantLanguageDetectionJobs'),
    }),
    json: ListDominantLanguageDetectionJobsRequestSchema,
    response: ListDominantLanguageDetectionJobsResponseSchema,
  })

export const postXAmzTargetComprehend20171127ListEndpointsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListEndpoints'),
  }),
  json: ListEndpointsRequestSchema,
  response: ListEndpointsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListEntitiesDetectionJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListEntitiesDetectionJobs'),
  }),
  json: ListEntitiesDetectionJobsRequestSchema,
  response: ListEntitiesDetectionJobsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListEntityRecognizerSummariesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListEntityRecognizerSummaries'),
  }),
  json: ListEntityRecognizerSummariesRequestSchema,
  response: ListEntityRecognizerSummariesResponseSchema,
})

export const postXAmzTargetComprehend20171127ListEntityRecognizersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListEntityRecognizers'),
  }),
  json: ListEntityRecognizersRequestSchema,
  response: ListEntityRecognizersResponseSchema,
})

export const postXAmzTargetComprehend20171127ListEventsDetectionJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListEventsDetectionJobs'),
  }),
  json: ListEventsDetectionJobsRequestSchema,
  response: ListEventsDetectionJobsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListFlywheelIterationHistoryHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListFlywheelIterationHistory'),
  }),
  json: ListFlywheelIterationHistoryRequestSchema,
  response: ListFlywheelIterationHistoryResponseSchema,
})

export const postXAmzTargetComprehend20171127ListFlywheelsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListFlywheels'),
  }),
  json: ListFlywheelsRequestSchema,
  response: ListFlywheelsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListKeyPhrasesDetectionJobs'),
  }),
  json: ListKeyPhrasesDetectionJobsRequestSchema,
  response: ListKeyPhrasesDetectionJobsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListPiiEntitiesDetectionJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListPiiEntitiesDetectionJobs'),
  }),
  json: ListPiiEntitiesDetectionJobsRequestSchema,
  response: ListPiiEntitiesDetectionJobsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListSentimentDetectionJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListSentimentDetectionJobs'),
  }),
  json: ListSentimentDetectionJobsRequestSchema,
  response: ListSentimentDetectionJobsResponseSchema,
})

export const postXAmzTargetComprehend20171127ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetComprehend20171127ListTargetedSentimentDetectionJobsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.ListTargetedSentimentDetectionJobs'),
    }),
    json: ListTargetedSentimentDetectionJobsRequestSchema,
    response: ListTargetedSentimentDetectionJobsResponseSchema,
  })

export const postXAmzTargetComprehend20171127ListTopicsDetectionJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.ListTopicsDetectionJobs'),
  }),
  json: ListTopicsDetectionJobsRequestSchema,
  response: ListTopicsDetectionJobsResponseSchema,
})

export const postXAmzTargetComprehend20171127PutResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetComprehend20171127StartDocumentClassificationJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartDocumentClassificationJob'),
  }),
  json: StartDocumentClassificationJobRequestSchema,
  response: StartDocumentClassificationJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StartDominantLanguageDetectionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.StartDominantLanguageDetectionJob'),
    }),
    json: StartDominantLanguageDetectionJobRequestSchema,
    response: StartDominantLanguageDetectionJobResponseSchema,
  })

export const postXAmzTargetComprehend20171127StartEntitiesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartEntitiesDetectionJob'),
  }),
  json: StartEntitiesDetectionJobRequestSchema,
  response: StartEntitiesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StartEventsDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartEventsDetectionJob'),
  }),
  json: StartEventsDetectionJobRequestSchema,
  response: StartEventsDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StartFlywheelIterationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartFlywheelIteration'),
  }),
  json: StartFlywheelIterationRequestSchema,
  response: StartFlywheelIterationResponseSchema,
})

export const postXAmzTargetComprehend20171127StartKeyPhrasesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartKeyPhrasesDetectionJob'),
  }),
  json: StartKeyPhrasesDetectionJobRequestSchema,
  response: StartKeyPhrasesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StartPiiEntitiesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartPiiEntitiesDetectionJob'),
  }),
  json: StartPiiEntitiesDetectionJobRequestSchema,
  response: StartPiiEntitiesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StartSentimentDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartSentimentDetectionJob'),
  }),
  json: StartSentimentDetectionJobRequestSchema,
  response: StartSentimentDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StartTargetedSentimentDetectionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.StartTargetedSentimentDetectionJob'),
    }),
    json: StartTargetedSentimentDetectionJobRequestSchema,
    response: StartTargetedSentimentDetectionJobResponseSchema,
  })

export const postXAmzTargetComprehend20171127StartTopicsDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StartTopicsDetectionJob'),
  }),
  json: StartTopicsDetectionJobRequestSchema,
  response: StartTopicsDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StopDominantLanguageDetectionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.StopDominantLanguageDetectionJob'),
    }),
    json: StopDominantLanguageDetectionJobRequestSchema,
    response: StopDominantLanguageDetectionJobResponseSchema,
  })

export const postXAmzTargetComprehend20171127StopEntitiesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StopEntitiesDetectionJob'),
  }),
  json: StopEntitiesDetectionJobRequestSchema,
  response: StopEntitiesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StopEventsDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StopEventsDetectionJob'),
  }),
  json: StopEventsDetectionJobRequestSchema,
  response: StopEventsDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StopKeyPhrasesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StopKeyPhrasesDetectionJob'),
  }),
  json: StopKeyPhrasesDetectionJobRequestSchema,
  response: StopKeyPhrasesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StopPiiEntitiesDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StopPiiEntitiesDetectionJob'),
  }),
  json: StopPiiEntitiesDetectionJobRequestSchema,
  response: StopPiiEntitiesDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StopSentimentDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StopSentimentDetectionJob'),
  }),
  json: StopSentimentDetectionJobRequestSchema,
  response: StopSentimentDetectionJobResponseSchema,
})

export const postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.StopTargetedSentimentDetectionJob'),
    }),
    json: StopTargetedSentimentDetectionJobRequestSchema,
    response: StopTargetedSentimentDetectionJobResponseSchema,
  })

export const postXAmzTargetComprehend20171127StopTrainingDocumentClassifierHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StopTrainingDocumentClassifier'),
  }),
  json: StopTrainingDocumentClassifierRequestSchema,
  response: StopTrainingDocumentClassifierResponseSchema,
})

export const postXAmzTargetComprehend20171127StopTrainingEntityRecognizerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.StopTrainingEntityRecognizer'),
  }),
  json: StopTrainingEntityRecognizerRequestSchema,
  response: StopTrainingEntityRecognizerResponseSchema,
})

export const postXAmzTargetComprehend20171127TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetComprehend20171127UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetComprehend20171127UpdateEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.UpdateEndpoint'),
  }),
  json: UpdateEndpointRequestSchema,
  response: UpdateEndpointResponseSchema,
})

export const postXAmzTargetComprehend20171127UpdateFlywheelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Comprehend_20171127.UpdateFlywheel'),
  }),
  json: UpdateFlywheelRequestSchema,
  response: UpdateFlywheelResponseSchema,
})
