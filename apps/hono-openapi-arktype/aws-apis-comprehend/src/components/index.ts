import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .configure({ ref: 'Float' })

export type Float = typeof FloatSchema.infer

export const DominantLanguageSchema = type({
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe(
      'The RFC 5646 language code for the dominant language. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
    ),
  ),
})
  .describe(
    'Returns the code for the dominant language in the input text and the level of confidence that Amazon Comprehend has in the accuracy of the detection.',
  )
  .configure({ ref: 'DominantLanguage' })

export type DominantLanguage = typeof DominantLanguageSchema.infer

export const ListOfDominantLanguagesSchema = type(DominantLanguageSchema)
  .array()
  .configure({ ref: 'ListOfDominantLanguages' })

export type ListOfDominantLanguages = typeof ListOfDominantLanguagesSchema.infer

export const BatchDetectDominantLanguageItemResultSchema = type({
  'Index?': type(IntegerSchema).and(
    type('unknown').describe('The zero-based index of the document in the input list.'),
  ),
  'Languages?': type(ListOfDominantLanguagesSchema).and(
    type('unknown').describe(
      'One or more <a>DominantLanguage</a> objects describing the dominant languages in the document.',
    ),
  ),
})
  .describe(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  )
  .configure({ ref: 'BatchDetectDominantLanguageItemResult' })

export type BatchDetectDominantLanguageItemResult =
  typeof BatchDetectDominantLanguageItemResultSchema.infer

export const ListOfDetectDominantLanguageResultSchema = type(
  BatchDetectDominantLanguageItemResultSchema,
)
  .array()
  .configure({ ref: 'ListOfDetectDominantLanguageResult' })

export type ListOfDetectDominantLanguageResult =
  typeof ListOfDetectDominantLanguageResultSchema.infer

export const BatchItemErrorSchema = type({
  'Index?': type(IntegerSchema).and(
    type('unknown').describe('The zero-based index of the document in the input list.'),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe('The numeric error code of the error.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('A text description of the error.'),
  ),
})
  .describe(
    'Describes an error that occurred while processing a document in a batch. The operation returns on <code>BatchItemError</code> object for each document that contained an error.',
  )
  .configure({ ref: 'BatchItemError' })

export type BatchItemError = typeof BatchItemErrorSchema.infer

export const BatchItemErrorListSchema = type(BatchItemErrorSchema)
  .array()
  .configure({ ref: 'BatchItemErrorList' })

export type BatchItemErrorList = typeof BatchItemErrorListSchema.infer

export const BatchDetectDominantLanguageResponseSchema = type({
  ResultList: type(ListOfDetectDominantLanguageResultSchema).and(
    type('unknown').describe(
      'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
    ),
  ),
  ErrorList: type(BatchItemErrorListSchema).and(
    type('unknown').describe(
      'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
    ),
  ),
}).configure({ ref: 'BatchDetectDominantLanguageResponse' })

export type BatchDetectDominantLanguageResponse =
  typeof BatchDetectDominantLanguageResponseSchema.infer

export const CustomerInputStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'CustomerInputString' })

export type CustomerInputString = typeof CustomerInputStringSchema.infer

export const CustomerInputStringListSchema = type(type(CustomerInputStringSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'CustomerInputStringList' })

export type CustomerInputStringList = typeof CustomerInputStringListSchema.infer

export const BatchDetectDominantLanguageRequestSchema = type({
  TextList: type(CustomerInputStringListSchema).and(
    type('unknown').describe(
      'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. Each document should contain at least 20 characters. The maximum size of each document is 5 KB.',
    ),
  ),
}).configure({ ref: 'BatchDetectDominantLanguageRequest' })

export type BatchDetectDominantLanguageRequest =
  typeof BatchDetectDominantLanguageRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const TextSizeLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'TextSizeLimitExceededException',
})

export type TextSizeLimitExceededException = typeof TextSizeLimitExceededExceptionSchema.infer

export const BatchSizeLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'BatchSizeLimitExceededException',
})

export type BatchSizeLimitExceededException = typeof BatchSizeLimitExceededExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const EntityTypeSchema = type(
  "'PERSON' | 'LOCATION' | 'ORGANIZATION' | 'COMMERCIAL_ITEM' | 'EVENT' | 'DATE' | 'QUANTITY' | 'TITLE' | 'OTHER'",
).configure({ ref: 'EntityType' })

export type EntityType = typeof EntityTypeSchema.infer

export const ChildBlockSchema = type({
  'ChildBlockId?': type(StringSchema).and(
    type('unknown').describe('Unique identifier for the child block.'),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe('Offset of the start of the child block within its parent block.'),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe('Offset of the end of the child block within its parent block.'),
  ),
})
  .describe('Nested block contained within a block.')
  .configure({ ref: 'ChildBlock' })

export type ChildBlock = typeof ChildBlockSchema.infer

export const ListOfChildBlocksSchema = type(ChildBlockSchema)
  .array()
  .configure({ ref: 'ListOfChildBlocks' })

export type ListOfChildBlocks = typeof ListOfChildBlocksSchema.infer

export const BlockReferenceSchema = type({
  'BlockId?': type(StringSchema).and(type('unknown').describe('Unique identifier for the block.')),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe('Offset of the start of the block within its parent block.'),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe('Offset of the end of the block within its parent block.'),
  ),
  'ChildBlocks?': type(ListOfChildBlocksSchema).and(
    type('unknown').describe('List of child blocks within this block.'),
  ),
})
  .describe('A reference to a block. ')
  .configure({ ref: 'BlockReference' })

export type BlockReference = typeof BlockReferenceSchema.infer

export const ListOfBlockReferencesSchema = type(BlockReferenceSchema)
  .array()
  .configure({ ref: 'ListOfBlockReferences' })

export type ListOfBlockReferences = typeof ListOfBlockReferencesSchema.infer

export const EntitySchema = type({
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
    ),
  ),
  'Type?': type(EntityTypeSchema).and(
    type('unknown').describe(
      '<p>The entity type. For entity detection using the built-in model, this field contains one of the standard entity types listed below.</p> <p>For custom entity detection, this field contains one of the entity types that you specified when you trained your custom model.</p>',
    ),
  ),
  'Text?': type(StringSchema).and(type('unknown').describe('The text of the entity.')),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The zero-based offset from the beginning of the source text to the first character in the entity.</p> <p>This field is empty for non-text input.</p>',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The zero-based offset from the beginning of the source text to the last character in the entity.</p> <p>This field is empty for non-text input.</p>',
    ),
  ),
  'BlockReferences?': type(ListOfBlockReferencesSchema).and(
    type('unknown').describe(
      'A reference to each block for this entity. This field is empty for plain-text input.',
    ),
  ),
})
  .describe('<p>Provides information about an entity. </p> <p> </p>')
  .configure({ ref: 'Entity' })

export type Entity = typeof EntitySchema.infer

export const ListOfEntitiesSchema = type(EntitySchema).array().configure({ ref: 'ListOfEntities' })

export type ListOfEntities = typeof ListOfEntitiesSchema.infer

export const BatchDetectEntitiesItemResultSchema = type({
  'Index?': type(IntegerSchema).and(
    type('unknown').describe('The zero-based index of the document in the input list.'),
  ),
  'Entities?': type(ListOfEntitiesSchema).and(
    type('unknown').describe(
      'One or more <a>Entity</a> objects, one for each entity detected in the document.',
    ),
  ),
})
  .describe(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  )
  .configure({ ref: 'BatchDetectEntitiesItemResult' })

export type BatchDetectEntitiesItemResult = typeof BatchDetectEntitiesItemResultSchema.infer

export const ListOfDetectEntitiesResultSchema = type(BatchDetectEntitiesItemResultSchema)
  .array()
  .configure({ ref: 'ListOfDetectEntitiesResult' })

export type ListOfDetectEntitiesResult = typeof ListOfDetectEntitiesResultSchema.infer

export const BatchDetectEntitiesResponseSchema = type({
  ResultList: type(ListOfDetectEntitiesResultSchema).and(
    type('unknown').describe(
      'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
    ),
  ),
  ErrorList: type(BatchItemErrorListSchema).and(
    type('unknown').describe(
      'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
    ),
  ),
}).configure({ ref: 'BatchDetectEntitiesResponse' })

export type BatchDetectEntitiesResponse = typeof BatchDetectEntitiesResponseSchema.infer

export const LanguageCodeSchema = type(
  "'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'ar' | 'hi' | 'ja' | 'ko' | 'zh' | 'zh-TW'",
).configure({ ref: 'LanguageCode' })

export type LanguageCode = typeof LanguageCodeSchema.infer

export const BatchDetectEntitiesRequestSchema = type({
  TextList: type(CustomerInputStringListSchema).and(
    type('unknown').describe(
      'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
}).configure({ ref: 'BatchDetectEntitiesRequest' })

export type BatchDetectEntitiesRequest = typeof BatchDetectEntitiesRequestSchema.infer

export const UnsupportedLanguageExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedLanguageException',
})

export type UnsupportedLanguageException = typeof UnsupportedLanguageExceptionSchema.infer

export const KeyPhraseSchema = type({
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
    ),
  ),
  'Text?': type(StringSchema).and(type('unknown').describe('The text of a key noun phrase.')),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based offset from the beginning of the source text to the first character in the key phrase.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based offset from the beginning of the source text to the last character in the key phrase.',
    ),
  ),
})
  .describe('Describes a key noun phrase.')
  .configure({ ref: 'KeyPhrase' })

export type KeyPhrase = typeof KeyPhraseSchema.infer

export const ListOfKeyPhrasesSchema = type(KeyPhraseSchema)
  .array()
  .configure({ ref: 'ListOfKeyPhrases' })

export type ListOfKeyPhrases = typeof ListOfKeyPhrasesSchema.infer

export const BatchDetectKeyPhrasesItemResultSchema = type({
  'Index?': type(IntegerSchema).and(
    type('unknown').describe('The zero-based index of the document in the input list.'),
  ),
  'KeyPhrases?': type(ListOfKeyPhrasesSchema).and(
    type('unknown').describe(
      'One or more <a>KeyPhrase</a> objects, one for each key phrase detected in the document.',
    ),
  ),
})
  .describe(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  )
  .configure({ ref: 'BatchDetectKeyPhrasesItemResult' })

export type BatchDetectKeyPhrasesItemResult = typeof BatchDetectKeyPhrasesItemResultSchema.infer

export const ListOfDetectKeyPhrasesResultSchema = type(BatchDetectKeyPhrasesItemResultSchema)
  .array()
  .configure({ ref: 'ListOfDetectKeyPhrasesResult' })

export type ListOfDetectKeyPhrasesResult = typeof ListOfDetectKeyPhrasesResultSchema.infer

export const BatchDetectKeyPhrasesResponseSchema = type({
  ResultList: type(ListOfDetectKeyPhrasesResultSchema).and(
    type('unknown').describe(
      'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
    ),
  ),
  ErrorList: type(BatchItemErrorListSchema).and(
    type('unknown').describe(
      'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
    ),
  ),
}).configure({ ref: 'BatchDetectKeyPhrasesResponse' })

export type BatchDetectKeyPhrasesResponse = typeof BatchDetectKeyPhrasesResponseSchema.infer

export const BatchDetectKeyPhrasesRequestSchema = type({
  TextList: type(CustomerInputStringListSchema).and(
    type('unknown').describe(
      'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
}).configure({ ref: 'BatchDetectKeyPhrasesRequest' })

export type BatchDetectKeyPhrasesRequest = typeof BatchDetectKeyPhrasesRequestSchema.infer

export const SentimentTypeSchema = type("'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' | 'MIXED'").configure({
  ref: 'SentimentType',
})

export type SentimentType = typeof SentimentTypeSchema.infer

export const SentimentScoreSchema = type({
  'Positive?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
    ),
  ),
  'Negative?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
    ),
  ),
  'Neutral?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
    ),
  ),
  'Mixed?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
    ),
  ),
})
  .describe(
    'Describes the level of confidence that Amazon Comprehend has in the accuracy of its detection of sentiments.',
  )
  .configure({ ref: 'SentimentScore' })

export type SentimentScore = typeof SentimentScoreSchema.infer

export const BatchDetectSentimentItemResultSchema = type({
  'Index?': type(IntegerSchema).and(
    type('unknown').describe('The zero-based index of the document in the input list.'),
  ),
  'Sentiment?': type(SentimentTypeSchema).and(
    type('unknown').describe('The sentiment detected in the document.'),
  ),
  'SentimentScore?': type(SentimentScoreSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its sentiment detection.',
    ),
  ),
})
  .describe(
    'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  )
  .configure({ ref: 'BatchDetectSentimentItemResult' })

export type BatchDetectSentimentItemResult = typeof BatchDetectSentimentItemResultSchema.infer

export const ListOfDetectSentimentResultSchema = type(BatchDetectSentimentItemResultSchema)
  .array()
  .configure({ ref: 'ListOfDetectSentimentResult' })

export type ListOfDetectSentimentResult = typeof ListOfDetectSentimentResultSchema.infer

export const BatchDetectSentimentResponseSchema = type({
  ResultList: type(ListOfDetectSentimentResultSchema).and(
    type('unknown').describe(
      'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
    ),
  ),
  ErrorList: type(BatchItemErrorListSchema).and(
    type('unknown').describe(
      'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
    ),
  ),
}).configure({ ref: 'BatchDetectSentimentResponse' })

export type BatchDetectSentimentResponse = typeof BatchDetectSentimentResponseSchema.infer

export const BatchDetectSentimentRequestSchema = type({
  TextList: type(CustomerInputStringListSchema).and(
    type('unknown').describe(
      'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB. ',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
}).configure({ ref: 'BatchDetectSentimentRequest' })

export type BatchDetectSentimentRequest = typeof BatchDetectSentimentRequestSchema.infer

export const PartOfSpeechTagTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'PartOfSpeechTagType' })

export type PartOfSpeechTagType = typeof PartOfSpeechTagTypeSchema.infer

export const PartOfSpeechTagSchema = type({
  'Tag?': type(PartOfSpeechTagTypeSchema).and(
    type('unknown').describe('Identifies the part of speech that the token represents.'),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Comprehend has that the part of speech was correctly identified.',
    ),
  ),
})
  .describe(
    'Identifies the part of speech represented by the token and gives the confidence that Amazon Comprehend has that the part of speech was correctly identified. For more information about the parts of speech that Amazon Comprehend can identify, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
  )
  .configure({ ref: 'PartOfSpeechTag' })

export type PartOfSpeechTag = typeof PartOfSpeechTagSchema.infer

export const SyntaxTokenSchema = type({
  'TokenId?': type(IntegerSchema).and(type('unknown').describe('A unique identifier for a token.')),
  'Text?': type(StringSchema).and(
    type('unknown').describe('The word that was recognized in the source text.'),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based offset from the beginning of the source text to the first character in the word.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based offset from the beginning of the source text to the last character in the word.',
    ),
  ),
  'PartOfSpeech?': type(PartOfSpeechTagSchema).and(
    type('unknown').describe(
      'Provides the part of speech label and the confidence level that Amazon Comprehend has that the part of speech was correctly identified. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
    ),
  ),
})
  .describe(
    'Represents a work in the input text that was recognized and assigned a part of speech. There is one syntax token record for each word in the source text.',
  )
  .configure({ ref: 'SyntaxToken' })

export type SyntaxToken = typeof SyntaxTokenSchema.infer

export const ListOfSyntaxTokensSchema = type(SyntaxTokenSchema)
  .array()
  .configure({ ref: 'ListOfSyntaxTokens' })

export type ListOfSyntaxTokens = typeof ListOfSyntaxTokensSchema.infer

export const BatchDetectSyntaxItemResultSchema = type({
  'Index?': type(IntegerSchema).and(
    type('unknown').describe('The zero-based index of the document in the input list.'),
  ),
  'SyntaxTokens?': type(ListOfSyntaxTokensSchema).and(
    type('unknown').describe(
      'The syntax tokens for the words in the document, one token for each word.',
    ),
  ),
})
  .describe(
    'The result of calling the operation. The operation returns one object that is successfully processed by the operation.',
  )
  .configure({ ref: 'BatchDetectSyntaxItemResult' })

export type BatchDetectSyntaxItemResult = typeof BatchDetectSyntaxItemResultSchema.infer

export const ListOfDetectSyntaxResultSchema = type(BatchDetectSyntaxItemResultSchema)
  .array()
  .configure({ ref: 'ListOfDetectSyntaxResult' })

export type ListOfDetectSyntaxResult = typeof ListOfDetectSyntaxResultSchema.infer

export const BatchDetectSyntaxResponseSchema = type({
  ResultList: type(ListOfDetectSyntaxResultSchema).and(
    type('unknown').describe(
      'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
    ),
  ),
  ErrorList: type(BatchItemErrorListSchema).and(
    type('unknown').describe(
      'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
    ),
  ),
}).configure({ ref: 'BatchDetectSyntaxResponse' })

export type BatchDetectSyntaxResponse = typeof BatchDetectSyntaxResponseSchema.infer

export const SyntaxLanguageCodeSchema = type("'en' | 'es' | 'fr' | 'de' | 'it' | 'pt'").configure({
  ref: 'SyntaxLanguageCode',
})

export type SyntaxLanguageCode = typeof SyntaxLanguageCodeSchema.infer

export const BatchDetectSyntaxRequestSchema = type({
  TextList: type(CustomerInputStringListSchema).and(
    type('unknown').describe(
      'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size for each document is 5 KB.',
    ),
  ),
  LanguageCode: type(SyntaxLanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt"). All documents must be in the same language.',
    ),
  ),
}).configure({ ref: 'BatchDetectSyntaxRequest' })

export type BatchDetectSyntaxRequest = typeof BatchDetectSyntaxRequestSchema.infer

export const ListOfDescriptiveMentionIndicesSchema = type(IntegerSchema)
  .array()
  .configure({ ref: 'ListOfDescriptiveMentionIndices' })

export type ListOfDescriptiveMentionIndices = typeof ListOfDescriptiveMentionIndicesSchema.infer

export const TargetedSentimentEntityTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'TargetedSentimentEntityType' })

export type TargetedSentimentEntityType = typeof TargetedSentimentEntityTypeSchema.infer

export const MentionSentimentSchema = type({
  'Sentiment?': type(SentimentTypeSchema).and(
    type('unknown').describe('The sentiment of the mention. '),
  ),
  'SentimentScore?': SentimentScoreSchema,
})
  .describe(
    '<p>Contains the sentiment and sentiment score for one mention of an entity.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  )
  .configure({ ref: 'MentionSentiment' })

export type MentionSentiment = typeof MentionSentimentSchema.infer

export const TargetedSentimentMentionSchema = type({
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'Model confidence that the entity is relevant. Value range is zero to one, where one is highest confidence.',
    ),
  ),
  'GroupScore?': type(FloatSchema).and(
    type('unknown').describe(
      'The confidence that all the entities mentioned in the group relate to the same entity.',
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe('The text in the document that identifies the entity.'),
  ),
  'Type?': type(TargetedSentimentEntityTypeSchema).and(
    type('unknown').describe(
      'The type of the entity. Amazon Comprehend supports a variety of <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-entities">entity types</a>.',
    ),
  ),
  'MentionSentiment?': type(MentionSentimentSchema).and(
    type('unknown').describe('Contains the sentiment and sentiment score for the mention.'),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe('The offset into the document text where the mention begins.'),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe('The offset into the document text where the mention ends.'),
  ),
})
  .describe(
    '<p>Information about one mention of an entity. The mention information includes the location of the mention in the text and the sentiment of the mention.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  )
  .configure({ ref: 'TargetedSentimentMention' })

export type TargetedSentimentMention = typeof TargetedSentimentMentionSchema.infer

export const ListOfMentionsSchema = type(TargetedSentimentMentionSchema)
  .array()
  .configure({ ref: 'ListOfMentions' })

export type ListOfMentions = typeof ListOfMentionsSchema.infer

export const TargetedSentimentEntitySchema = type({
  'DescriptiveMentionIndex?': type(ListOfDescriptiveMentionIndicesSchema).and(
    type('unknown').describe(
      'One or more index into the Mentions array that provides the best name for the entity group.',
    ),
  ),
  'Mentions?': type(ListOfMentionsSchema).and(
    type('unknown').describe(
      'An array of mentions of the entity in the document. The array represents a co-reference group. See <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-values"> Co-reference group</a> for an example. ',
    ),
  ),
})
  .describe(
    '<p>Information about one of the entities found by targeted sentiment analysis.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  )
  .configure({ ref: 'TargetedSentimentEntity' })

export type TargetedSentimentEntity = typeof TargetedSentimentEntitySchema.infer

export const ListOfTargetedSentimentEntitiesSchema = type(TargetedSentimentEntitySchema)
  .array()
  .configure({ ref: 'ListOfTargetedSentimentEntities' })

export type ListOfTargetedSentimentEntities = typeof ListOfTargetedSentimentEntitiesSchema.infer

export const BatchDetectTargetedSentimentItemResultSchema = type({
  'Index?': type(IntegerSchema).and(
    type('unknown').describe('The zero-based index of this result in the input list.'),
  ),
  'Entities?': type(ListOfTargetedSentimentEntitiesSchema).and(
    type('unknown').describe('An array of targeted sentiment entities.'),
  ),
})
  .describe('Analysis results for one of the documents in the batch.')
  .configure({ ref: 'BatchDetectTargetedSentimentItemResult' })

export type BatchDetectTargetedSentimentItemResult =
  typeof BatchDetectTargetedSentimentItemResultSchema.infer

export const ListOfDetectTargetedSentimentResultSchema = type(
  BatchDetectTargetedSentimentItemResultSchema,
)
  .array()
  .configure({ ref: 'ListOfDetectTargetedSentimentResult' })

export type ListOfDetectTargetedSentimentResult =
  typeof ListOfDetectTargetedSentimentResultSchema.infer

export const BatchDetectTargetedSentimentResponseSchema = type({
  ResultList: type(ListOfDetectTargetedSentimentResultSchema).and(
    type('unknown').describe(
      'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
    ),
  ),
  ErrorList: type(BatchItemErrorListSchema).and(
    type('unknown').describe('List of errors that the operation can return.'),
  ),
}).configure({ ref: 'BatchDetectTargetedSentimentResponse' })

export type BatchDetectTargetedSentimentResponse =
  typeof BatchDetectTargetedSentimentResponseSchema.infer

export const BatchDetectTargetedSentimentRequestSchema = type({
  TextList: type(CustomerInputStringListSchema).and(
    type('unknown').describe(
      'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. Currently, English is the only supported language.',
    ),
  ),
}).configure({ ref: 'BatchDetectTargetedSentimentRequest' })

export type BatchDetectTargetedSentimentRequest =
  typeof BatchDetectTargetedSentimentRequestSchema.infer

export const DocumentClassSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the class.')),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The confidence score that Amazon Comprehend has this class correctly attributed.',
    ),
  ),
  'Page?': type(IntegerSchema).and(
    type('unknown').describe(
      'Page number in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
    ),
  ),
})
  .describe('Specifies the class that categorizes the document being analyzed')
  .configure({ ref: 'DocumentClass' })

export type DocumentClass = typeof DocumentClassSchema.infer

export const ListOfClassesSchema = type(DocumentClassSchema)
  .array()
  .configure({ ref: 'ListOfClasses' })

export type ListOfClasses = typeof ListOfClassesSchema.infer

export const DocumentLabelSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the label.')),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The confidence score that Amazon Comprehend has this label correctly attributed.',
    ),
  ),
  'Page?': type(IntegerSchema).and(
    type('unknown').describe(
      'Page number where the label occurs. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
    ),
  ),
})
  .describe('Specifies one of the label or labels that categorize the document being analyzed.')
  .configure({ ref: 'DocumentLabel' })

export type DocumentLabel = typeof DocumentLabelSchema.infer

export const ListOfLabelsSchema = type(DocumentLabelSchema)
  .array()
  .configure({ ref: 'ListOfLabels' })

export type ListOfLabels = typeof ListOfLabelsSchema.infer

export const ExtractedCharactersListItemSchema = type({
  'Page?': type(IntegerSchema).and(type('unknown').describe('Page number.')),
  'Count?': type(IntegerSchema).and(
    type('unknown').describe('Number of characters extracted from each page.'),
  ),
})
  .describe('Array of the number of characters extracted from each page.')
  .configure({ ref: 'ExtractedCharactersListItem' })

export type ExtractedCharactersListItem = typeof ExtractedCharactersListItemSchema.infer

export const ListOfExtractedCharactersSchema = type(ExtractedCharactersListItemSchema)
  .array()
  .configure({ ref: 'ListOfExtractedCharacters' })

export type ListOfExtractedCharacters = typeof ListOfExtractedCharactersSchema.infer

export const DocumentMetadataSchema = type({
  'Pages?': type(IntegerSchema).and(type('unknown').describe('Number of pages in the document.')),
  'ExtractedCharacters?': type(ListOfExtractedCharactersSchema).and(
    type('unknown').describe(
      'List of pages in the document, with the number of characters extracted from each page.',
    ),
  ),
})
  .describe('Information about the document, discovered during text extraction.')
  .configure({ ref: 'DocumentMetadata' })

export type DocumentMetadata = typeof DocumentMetadataSchema.infer

export const DocumentTypeSchema = type(
  "'NATIVE_PDF' | 'SCANNED_PDF' | 'MS_WORD' | 'IMAGE' | 'PLAIN_TEXT' | 'TEXTRACT_DETECT_DOCUMENT_TEXT_JSON' | 'TEXTRACT_ANALYZE_DOCUMENT_JSON'",
).configure({ ref: 'DocumentType' })

export type DocumentType = typeof DocumentTypeSchema.infer

export const DocumentTypeListItemSchema = type({
  'Page?': type(IntegerSchema).and(type('unknown').describe('Page number.')),
  'Type?': type(DocumentTypeSchema).and(type('unknown').describe('Document type.')),
})
  .describe('Document type for each page in the document.')
  .configure({ ref: 'DocumentTypeListItem' })

export type DocumentTypeListItem = typeof DocumentTypeListItemSchema.infer

export const ListOfDocumentTypeSchema = type(DocumentTypeListItemSchema)
  .array()
  .configure({ ref: 'ListOfDocumentType' })

export type ListOfDocumentType = typeof ListOfDocumentTypeSchema.infer

export const PageBasedErrorCodeSchema = type(
  "'TEXTRACT_BAD_PAGE' | 'TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED' | 'PAGE_CHARACTERS_EXCEEDED' | 'PAGE_SIZE_EXCEEDED' | 'INTERNAL_SERVER_ERROR'",
).configure({ ref: 'PageBasedErrorCode' })

export type PageBasedErrorCode = typeof PageBasedErrorCodeSchema.infer

export const ErrorsListItemSchema = type({
  'Page?': type(IntegerSchema).and(
    type('unknown').describe('Page number where the error occurred.'),
  ),
  'ErrorCode?': type(PageBasedErrorCodeSchema).and(
    type('unknown').describe('Error code for the cause of the error.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('Text message explaining the reason for the error.'),
  ),
})
  .describe(
    '<p>Text extraction encountered one or more page-level errors in the input document.</p> <p>The <code>ErrorCode</code> contains one of the following values:</p> <ul> <li> <p>TEXTRACT_BAD_PAGE - Amazon Textract cannot read the page. For more information about page limits in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-document.html"> Page Quotas in Amazon Textract</a>.</p> </li> <li> <p>TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED - The number of requests exceeded your throughput limit. For more information about throughput quotas in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-quotas-explained.html"> Default quotas in Amazon Textract</a>.</p> </li> <li> <p>PAGE_CHARACTERS_EXCEEDED - Too many text characters on the page (10,000 characters maximum).</p> </li> <li> <p>PAGE_SIZE_EXCEEDED - The maximum page size is 10 MB.</p> </li> <li> <p>INTERNAL_SERVER_ERROR - The request encountered a service issue. Try the API request again.</p> </li> </ul>',
  )
  .configure({ ref: 'ErrorsListItem' })

export type ErrorsListItem = typeof ErrorsListItemSchema.infer

export const ListOfErrorsSchema = type(ErrorsListItemSchema)
  .array()
  .configure({ ref: 'ListOfErrors' })

export type ListOfErrors = typeof ListOfErrorsSchema.infer

export const PageBasedWarningCodeSchema = type(
  "'INFERENCING_PLAINTEXT_WITH_NATIVE_TRAINED_MODEL' | 'INFERENCING_NATIVE_DOCUMENT_WITH_PLAINTEXT_TRAINED_MODEL'",
).configure({ ref: 'PageBasedWarningCode' })

export type PageBasedWarningCode = typeof PageBasedWarningCodeSchema.infer

export const WarningsListItemSchema = type({
  'Page?': type(IntegerSchema).and(type('unknown').describe('Page number in the input document.')),
  'WarnCode?': type(PageBasedWarningCodeSchema).and(
    type('unknown').describe('The type of warning.'),
  ),
  'WarnMessage?': type(StringSchema).and(
    type('unknown').describe('Text message associated with the warning.'),
  ),
})
  .describe(
    '<p>The system identified one of the following warnings while processing the input document:</p> <ul> <li> <p>The document to classify is plain text, but the classifier is a native model.</p> </li> <li> <p>The document to classify is semi-structured, but the classifier is a plain-text model.</p> </li> </ul>',
  )
  .configure({ ref: 'WarningsListItem' })

export type WarningsListItem = typeof WarningsListItemSchema.infer

export const ListOfWarningsSchema = type(WarningsListItemSchema)
  .array()
  .configure({ ref: 'ListOfWarnings' })

export type ListOfWarnings = typeof ListOfWarningsSchema.infer

export const ClassifyDocumentResponseSchema = type({
  'Classes?': type(ListOfClassesSchema).and(
    type('unknown').describe(
      'The classes used by the document being analyzed. These are used for multi-class trained models. Individual classes are mutually exclusive and each document is expected to have only a single class assigned to it. For example, an animal can be a dog or a cat, but not both at the same time. ',
    ),
  ),
  'Labels?': type(ListOfLabelsSchema).and(
    type('unknown').describe(
      'The labels used the document being analyzed. These are used for multi-label trained models. Individual labels represent different categories that are related in some manner and are not mutually exclusive. For example, a movie can be just an action movie, or it can be an action movie, a science fiction movie, and a comedy, all at the same time. ',
    ),
  ),
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe(
      'Extraction information about the document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
    ),
  ),
  'DocumentType?': type(ListOfDocumentTypeSchema).and(
    type('unknown').describe(
      'The document type for each page in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
    ),
  ),
  'Errors?': type(ListOfErrorsSchema).and(
    type('unknown').describe(
      'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
    ),
  ),
  'Warnings?': type(ListOfWarningsSchema).and(
    type('unknown').describe(
      '<p>Warnings detected while processing the input document. The response includes a warning if there is a mismatch between the input document type and the model type associated with the endpoint that you specified. The response can also include warnings for individual pages that have a mismatch. </p> <p>The field is empty if the system generated no warnings.</p>',
    ),
  ),
}).configure({ ref: 'ClassifyDocumentResponse' })

export type ClassifyDocumentResponse = typeof ClassifyDocumentResponseSchema.infer

export const DocumentClassifierEndpointArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier-endpoint\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'DocumentClassifierEndpointArn' })

export type DocumentClassifierEndpointArn = typeof DocumentClassifierEndpointArnSchema.infer

export const SemiStructuredDocumentBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'SemiStructuredDocumentBlob' })

export type SemiStructuredDocumentBlob = typeof SemiStructuredDocumentBlobSchema.infer

export const DocumentReadActionSchema = type(
  "'TEXTRACT_DETECT_DOCUMENT_TEXT' | 'TEXTRACT_ANALYZE_DOCUMENT'",
).configure({ ref: 'DocumentReadAction' })

export type DocumentReadAction = typeof DocumentReadActionSchema.infer

export const DocumentReadModeSchema = type(
  "'SERVICE_DEFAULT' | 'FORCE_DOCUMENT_READ_ACTION'",
).configure({ ref: 'DocumentReadMode' })

export type DocumentReadMode = typeof DocumentReadModeSchema.infer

export const DocumentReadFeatureTypesSchema = type("'TABLES' | 'FORMS'")
  .describe(
    '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns additional information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns additional information about any forms that are detected in the input document. </p> </li> </ul>',
  )
  .configure({ ref: 'DocumentReadFeatureTypes' })

export type DocumentReadFeatureTypes = typeof DocumentReadFeatureTypesSchema.infer

export const ListOfDocumentReadFeatureTypesSchema = type(
  type(DocumentReadFeatureTypesSchema).array(),
)
  .and(type('1 <= unknown[] <= 2'))
  .configure({ ref: 'ListOfDocumentReadFeatureTypes' })

export type ListOfDocumentReadFeatureTypes = typeof ListOfDocumentReadFeatureTypesSchema.infer

export const DocumentReaderConfigSchema = type({
  DocumentReadAction: type(DocumentReadActionSchema).and(
    type('unknown').describe(
      '<p>This field defines the Amazon Textract API operation that Amazon Comprehend uses to extract text from PDF files and image files. Enter one of the following values:</p> <ul> <li> <p> <code>TEXTRACT_DETECT_DOCUMENT_TEXT</code> - The Amazon Comprehend service uses the <code>DetectDocumentText</code> API operation. </p> </li> <li> <p> <code>TEXTRACT_ANALYZE_DOCUMENT</code> - The Amazon Comprehend service uses the <code>AnalyzeDocument</code> API operation. </p> </li> </ul>',
    ),
  ),
  'DocumentReadMode?': type(DocumentReadModeSchema).and(
    type('unknown').describe(
      '<p>Determines the text extraction actions for PDF files. Enter one of the following values:</p> <ul> <li> <p> <code>SERVICE_DEFAULT</code> - use the Amazon Comprehend service defaults for PDF files.</p> </li> <li> <p> <code>FORCE_DOCUMENT_READ_ACTION</code> - Amazon Comprehend uses the Textract API specified by DocumentReadAction for all PDF files, including digital PDF files. </p> </li> </ul>',
    ),
  ),
  'FeatureTypes?': type(ListOfDocumentReadFeatureTypesSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns information and the data from any forms that are detected in the input document. </p> </li> </ul>',
    ),
  ),
})
  .describe(
    '<p>Provides configuration parameters to override the default actions for extracting text from PDF documents and image files. </p> <p> By default, Amazon Comprehend performs the following actions to extract text from files, based on the input file type: </p> <ul> <li> <p> <b>Word files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Digital PDF files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Image files and scanned PDF files</b> - Amazon Comprehend uses the Amazon Textract <code>DetectDocumentText</code> API to extract the text. </p> </li> </ul> <p> <code>DocumentReaderConfig</code> does not apply to plain text files or Word files.</p> <p> For image files and PDF documents, you can override these default actions using the fields listed below. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-set-textract-options.html"> Setting text extraction options</a> in the Comprehend Developer Guide. </p>',
  )
  .configure({ ref: 'DocumentReaderConfig' })

export type DocumentReaderConfig = typeof DocumentReaderConfigSchema.infer

export const ClassifyDocumentRequestSchema = type({
  'Text?': type(CustomerInputStringSchema).and(
    type('unknown').describe(
      'The document text to be analyzed. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
    ),
  ),
  EndpointArn: type(DocumentClassifierEndpointArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
    ),
  ),
  'Bytes?': type(SemiStructuredDocumentBlobSchema).and(
    type('unknown').describe(
      '<p>Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to classify documents, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
    ),
  ),
  'DocumentReaderConfig?': type(DocumentReaderConfigSchema).and(
    type('unknown').describe(
      'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
    ),
  ),
}).configure({ ref: 'ClassifyDocumentRequest' })

export type ClassifyDocumentRequest = typeof ClassifyDocumentRequestSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ResourceUnavailableException',
})

export type ResourceUnavailableException = typeof ResourceUnavailableExceptionSchema.infer

export const PiiEntityTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'PiiEntityType' })

export type PiiEntityType = typeof PiiEntityTypeSchema.infer

export const EntityLabelSchema = type({
  'Name?': type(PiiEntityTypeSchema).and(type('unknown').describe('The name of the label.')),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
    ),
  ),
})
  .describe(
    'Specifies one of the label or labels that categorize the personally identifiable information (PII) entity being analyzed.',
  )
  .configure({ ref: 'EntityLabel' })

export type EntityLabel = typeof EntityLabelSchema.infer

export const ListOfEntityLabelsSchema = type(EntityLabelSchema)
  .array()
  .configure({ ref: 'ListOfEntityLabels' })

export type ListOfEntityLabels = typeof ListOfEntityLabelsSchema.infer

export const ContainsPiiEntitiesResponseSchema = type({
  'Labels?': type(ListOfEntityLabelsSchema).and(
    type('unknown').describe(
      'The labels used in the document being analyzed. Individual labels represent personally identifiable information (PII) entity types.',
    ),
  ),
}).configure({ ref: 'ContainsPiiEntitiesResponse' })

export type ContainsPiiEntitiesResponse = typeof ContainsPiiEntitiesResponseSchema.infer

export const ContainsPiiEntitiesRequestSchema = type({
  Text: type(StringSchema).and(
    type('unknown').describe('A UTF-8 text string. The maximum string size is 100 KB.'),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. Currently, English is the only valid language.',
    ),
  ),
}).configure({ ref: 'ContainsPiiEntitiesRequest' })

export type ContainsPiiEntitiesRequest = typeof ContainsPiiEntitiesRequestSchema.infer

export const ComprehendDatasetArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\/[a-zA-Z0-9](-*[a-zA-Z0-9])*\/dataset\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ComprehendDatasetArn' })

export type ComprehendDatasetArn = typeof ComprehendDatasetArnSchema.infer

export const CreateDatasetResponseSchema = type({
  'DatasetArn?': type(ComprehendDatasetArnSchema).and(
    type('unknown').describe('The ARN of the dataset.'),
  ),
}).configure({ ref: 'CreateDatasetResponse' })

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const ComprehendFlywheelArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ComprehendFlywheelArn' })

export type ComprehendFlywheelArn = typeof ComprehendFlywheelArnSchema.infer

export const ComprehendArnNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'ComprehendArnName' })

export type ComprehendArnName = typeof ComprehendArnNameSchema.infer

export const DatasetTypeSchema = type("'TRAIN' | 'TEST'").configure({ ref: 'DatasetType' })

export type DatasetType = typeof DatasetTypeSchema.infer

export const DescriptionSchema = type('string')
  .and(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const AttributeNamesListItemSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'AttributeNamesListItem' })

export type AttributeNamesListItem = typeof AttributeNamesListItemSchema.infer

export const AttributeNamesListSchema = type(AttributeNamesListItemSchema)
  .array()
  .configure({ ref: 'AttributeNamesList' })

export type AttributeNamesList = typeof AttributeNamesListSchema.infer

export const S3UriSchema = type('string')
  .and(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3Uri' })

export type S3Uri = typeof S3UriSchema.infer

export const AugmentedManifestsDocumentTypeFormatSchema = type(
  "'PLAIN_TEXT_DOCUMENT' | 'SEMI_STRUCTURED_DOCUMENT'",
).configure({ ref: 'AugmentedManifestsDocumentTypeFormat' })

export type AugmentedManifestsDocumentTypeFormat =
  typeof AugmentedManifestsDocumentTypeFormatSchema.infer

export const DatasetAugmentedManifestsListItemSchema = type({
  AttributeNames: type(AttributeNamesListSchema).and(
    type('unknown').describe(
      '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
    ),
  ),
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe('The Amazon S3 location of the augmented manifest file.'),
  ),
  'AnnotationDataS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
    ),
  ),
  'SourceDocumentsS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
    ),
  ),
  'DocumentType?': type(AugmentedManifestsDocumentTypeFormatSchema).and(
    type('unknown').describe(
      "<p>The type of augmented manifest. If you don't specify, the default is PlainTextDocument. </p> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p>",
    ),
  ),
})
  .describe(
    'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  )
  .configure({ ref: 'DatasetAugmentedManifestsListItem' })

export type DatasetAugmentedManifestsListItem = typeof DatasetAugmentedManifestsListItemSchema.infer

export const DatasetAugmentedManifestsListSchema = type(DatasetAugmentedManifestsListItemSchema)
  .array()
  .configure({ ref: 'DatasetAugmentedManifestsList' })

export type DatasetAugmentedManifestsList = typeof DatasetAugmentedManifestsListSchema.infer

export const DatasetDataFormatSchema = type("'COMPREHEND_CSV' | 'AUGMENTED_MANIFEST'").configure({
  ref: 'DatasetDataFormat',
})

export type DatasetDataFormat = typeof DatasetDataFormatSchema.infer

export const LabelDelimiterSchema = type('string')
  .and(/^[ ~!@#$%^*\-_+=|\\:;\t>?\/]$/)
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
  .configure({ ref: 'LabelDelimiter' })

export type LabelDelimiter = typeof LabelDelimiterSchema.infer

export const DatasetDocumentClassifierInputDataConfigSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
    ),
  ),
  'LabelDelimiter?': type(LabelDelimiterSchema).and(
    type('unknown').describe(
      "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
    ),
  ),
})
  .describe(
    '<p>Describes the dataset input data configuration for a document classifier model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  )
  .configure({ ref: 'DatasetDocumentClassifierInputDataConfig' })

export type DatasetDocumentClassifierInputDataConfig =
  typeof DatasetDocumentClassifierInputDataConfigSchema.infer

export const DatasetEntityRecognizerAnnotationsSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
    ),
  ),
})
  .describe('Describes the annotations associated with a entity recognizer.')
  .configure({ ref: 'DatasetEntityRecognizerAnnotations' })

export type DatasetEntityRecognizerAnnotations =
  typeof DatasetEntityRecognizerAnnotationsSchema.infer

export const InputFormatSchema = type("'ONE_DOC_PER_FILE' | 'ONE_DOC_PER_LINE'").configure({
  ref: 'InputFormat',
})

export type InputFormat = typeof InputFormatSchema.infer

export const DatasetEntityRecognizerDocumentsSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      ' Specifies the Amazon S3 location where the documents for the dataset are located. ',
    ),
  ),
  'InputFormat?': type(InputFormatSchema).and(
    type('unknown').describe(
      ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
    ),
  ),
})
  .describe('Describes the documents submitted with a dataset for an entity recognizer model.')
  .configure({ ref: 'DatasetEntityRecognizerDocuments' })

export type DatasetEntityRecognizerDocuments = typeof DatasetEntityRecognizerDocumentsSchema.infer

export const DatasetEntityRecognizerEntityListSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe('Specifies the Amazon S3 location where the entity list is located.'),
  ),
})
  .describe(
    '<p>Describes the dataset entity list for an entity recognizer model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-training-data-cer.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  )
  .configure({ ref: 'DatasetEntityRecognizerEntityList' })

export type DatasetEntityRecognizerEntityList = typeof DatasetEntityRecognizerEntityListSchema.infer

export const DatasetEntityRecognizerInputDataConfigSchema = type({
  'Annotations?': type(DatasetEntityRecognizerAnnotationsSchema).and(
    type('unknown').describe(
      'The S3 location of the annotation documents for your custom entity recognizer.',
    ),
  ),
  Documents: type(DatasetEntityRecognizerDocumentsSchema).and(
    type('unknown').describe(
      'The format and location of the training documents for your custom entity recognizer.',
    ),
  ),
  'EntityList?': type(DatasetEntityRecognizerEntityListSchema).and(
    type('unknown').describe(
      'The S3 location of the entity list for your custom entity recognizer.',
    ),
  ),
})
  .describe(
    'Specifies the format and location of the input data. You must provide either the <code>Annotations</code> parameter or the <code>EntityList</code> parameter.',
  )
  .configure({ ref: 'DatasetEntityRecognizerInputDataConfig' })

export type DatasetEntityRecognizerInputDataConfig =
  typeof DatasetEntityRecognizerInputDataConfigSchema.infer

export const DatasetInputDataConfigSchema = type({
  'AugmentedManifests?': type(DatasetAugmentedManifestsListSchema).and(
    type('unknown').describe(
      'A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth. ',
    ),
  ),
  'DataFormat?': type(DatasetDataFormatSchema).and(
    type('unknown').describe(
      '<p> <code>COMPREHEND_CSV</code>: The data format is a two-column CSV file, where the first column contains labels and the second column contains documents.</p> <p> <code>AUGMENTED_MANIFEST</code>: The data format </p>',
    ),
  ),
  'DocumentClassifierInputDataConfig?': type(DatasetDocumentClassifierInputDataConfigSchema).and(
    type('unknown').describe(
      '<p>The input properties for training a document classifier model. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
    ),
  ),
  'EntityRecognizerInputDataConfig?': type(DatasetEntityRecognizerInputDataConfigSchema).and(
    type('unknown').describe('The input properties for training an entity recognizer model.'),
  ),
})
  .describe('Specifies the format and location of the input data for the dataset.')
  .configure({ ref: 'DatasetInputDataConfig' })

export type DatasetInputDataConfig = typeof DatasetInputDataConfigSchema.infer

export const ClientRequestTokenStringSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientRequestTokenString' })

export type ClientRequestTokenString = typeof ClientRequestTokenStringSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The initial part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the key portion of the pair, with multiple possible values such as “sales,” “legal,” and “administration.” ',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      ' The second part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the initial (key) portion of the pair, with a value of “sales” to indicate the sales department. ',
    ),
  ),
})
  .describe(
    'A key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with the key-value pair ‘Department’:’Sales’ might be added to a resource to indicate its use by a particular department. ',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const CreateDatasetRequestSchema = type({
  FlywheelArn: type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the flywheel of the flywheel to receive the data.',
    ),
  ),
  DatasetName: type(ComprehendArnNameSchema).and(type('unknown').describe('Name of the dataset.')),
  'DatasetType?': type(DatasetTypeSchema).and(
    type('unknown').describe(
      'The dataset type. You can specify that the data in a dataset is for training the model or for testing the model.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Description of the dataset.'),
  ),
  InputDataConfig: type(DatasetInputDataConfigSchema).and(
    type('unknown').describe(
      'Information about the input data configuration. The type of input data varies based on the format of the input and whether the data is for a classifier model or an entity recognition model.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('Tags for the dataset.')),
}).configure({ ref: 'CreateDatasetRequest' })

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DocumentClassifierArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'DocumentClassifierArn' })

export type DocumentClassifierArn = typeof DocumentClassifierArnSchema.infer

export const CreateDocumentClassifierResponseSchema = type({
  'DocumentClassifierArn?': type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the document classifier.',
    ),
  ),
}).configure({ ref: 'CreateDocumentClassifierResponse' })

export type CreateDocumentClassifierResponse = typeof CreateDocumentClassifierResponseSchema.infer

export const VersionNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'VersionName' })

export type VersionName = typeof VersionNameSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'IamRoleArn' })

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const DocumentClassifierDataFormatSchema = type(
  "'COMPREHEND_CSV' | 'AUGMENTED_MANIFEST'",
).configure({ ref: 'DocumentClassifierDataFormat' })

export type DocumentClassifierDataFormat = typeof DocumentClassifierDataFormatSchema.infer

export const SplitSchema = type("'TRAIN' | 'TEST'").configure({ ref: 'Split' })

export type Split = typeof SplitSchema.infer

export const AugmentedManifestsListItemSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe('The Amazon S3 location of the augmented manifest file.'),
  ),
  'Split?': type(SplitSchema).and(
    type('unknown').describe(
      "<p>The purpose of the data you've provided in the augmented manifest. You can either train or test this data. If you don't specify, the default is train.</p> <p>TRAIN - all of the documents in the manifest will be used for training. If no test documents are provided, Amazon Comprehend will automatically reserve a portion of the training documents for testing.</p> <p> TEST - all of the documents in the manifest will be used for testing.</p>",
    ),
  ),
  AttributeNames: type(AttributeNamesListSchema).and(
    type('unknown').describe(
      '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
    ),
  ),
  'AnnotationDataS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
    ),
  ),
  'SourceDocumentsS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
    ),
  ),
  'DocumentType?': type(AugmentedManifestsDocumentTypeFormatSchema).and(
    type('unknown').describe(
      "<p>The type of augmented manifest. PlainTextDocument or SemiStructuredDocument. If you don't specify, the default is PlainTextDocument. </p> <ul> <li> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p> </li> <li> <p> <code>SEMI_STRUCTURED_DOCUMENT</code> A document type with positional and structural context, like a PDF. For training with Amazon Comprehend, only PDFs are supported. For inference, Amazon Comprehend support PDFs, DOCX and TXT.</p> </li> </ul>",
    ),
  ),
})
  .describe(
    'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  )
  .configure({ ref: 'AugmentedManifestsListItem' })

export type AugmentedManifestsListItem = typeof AugmentedManifestsListItemSchema.infer

export const DocumentClassifierAugmentedManifestsListSchema = type(AugmentedManifestsListItemSchema)
  .array()
  .configure({ ref: 'DocumentClassifierAugmentedManifestsList' })

export type DocumentClassifierAugmentedManifestsList =
  typeof DocumentClassifierAugmentedManifestsListSchema.infer

export const DocumentClassifierDocumentTypeFormatSchema = type(
  "'PLAIN_TEXT_DOCUMENT' | 'SEMI_STRUCTURED_DOCUMENT'",
).configure({ ref: 'DocumentClassifierDocumentTypeFormat' })

export type DocumentClassifierDocumentTypeFormat =
  typeof DocumentClassifierDocumentTypeFormatSchema.infer

export const DocumentClassifierDocumentsSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      'The S3 URI location of the training documents specified in the S3Uri CSV file.',
    ),
  ),
  'TestS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The S3 URI location of the test documents included in the TestS3Uri CSV file. This field is not required if you do not specify a test CSV file.',
    ),
  ),
})
  .describe(
    'The location of the training documents. This parameter is required in a request to create a native classifier model.',
  )
  .configure({ ref: 'DocumentClassifierDocuments' })

export type DocumentClassifierDocuments = typeof DocumentClassifierDocumentsSchema.infer

export const DocumentClassifierInputDataConfigSchema = type({
  'DataFormat?': type(DocumentClassifierDataFormatSchema).and(
    type('unknown').describe(
      "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A two-column CSV file, where labels are provided in the first column, and documents are provided in the second. If you use this value, you must provide the <code>S3Uri</code> parameter in your request.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its associated labels. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
    ),
  ),
  'S3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
    ),
  ),
  'TestS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'This specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling. ',
    ),
  ),
  'LabelDelimiter?': type(LabelDelimiterSchema).and(
    type('unknown').describe(
      "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
    ),
  ),
  'AugmentedManifests?': type(DocumentClassifierAugmentedManifestsListSchema).and(
    type('unknown').describe(
      '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
    ),
  ),
  'DocumentType?': type(DocumentClassifierDocumentTypeFormatSchema).and(
    type('unknown').describe(
      'The type of input documents for training the model. Provide plain-text documents to create a plain-text model, and provide semi-structured documents to create a native model.',
    ),
  ),
  'Documents?': type(DocumentClassifierDocumentsSchema).and(
    type('unknown').describe(
      'The S3 location of the training documents. This parameter is required in a request to create a native classifier model.',
    ),
  ),
  'DocumentReaderConfig?': DocumentReaderConfigSchema,
})
  .describe(
    '<p>The input properties for training a document classifier. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  )
  .configure({ ref: 'DocumentClassifierInputDataConfig' })

export type DocumentClassifierInputDataConfig = typeof DocumentClassifierInputDataConfigSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(/^\p{ASCII}+$/u)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'KmsKeyId' })

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const DocumentClassifierOutputDataConfigSchema = type({
  'S3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      '<p>When you use the <code>OutputDataConfig</code> object while creating a custom classifier, you specify the Amazon S3 location where you want to write the confusion matrix and other output files. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of this output file.</p> <p>When the custom classifier job is finished, the service creates the output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the confusion matrix.</p>',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
    ),
  ),
  'FlywheelStatsS3Prefix?': type(S3UriSchema).and(
    type('unknown').describe(
      'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
    ),
  ),
})
  .describe(
    'Provide the location for output data from a custom classifier job. This field is mandatory if you are training a native classifier model.',
  )
  .configure({ ref: 'DocumentClassifierOutputDataConfig' })

export type DocumentClassifierOutputDataConfig =
  typeof DocumentClassifierOutputDataConfigSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/[-0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'SecurityGroupId' })

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'SecurityGroupIds' })

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const SubnetIdSchema = type('string')
  .and(/[-0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'SubnetId' })

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetsSchema = type(type(SubnetIdSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'Subnets' })

export type Subnets = typeof SubnetsSchema.infer

export const VpcConfigSchema = type({
  SecurityGroupIds: type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      'The ID number for a security group on an instance of your private VPC. Security groups on your VPC function serve as a virtual firewall to control inbound and outbound traffic and provides security for the resources that you’ll be accessing on the VPC. This ID number is preceded by "sg-", for instance: "sg-03b388029b0a285ea". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for your VPC</a>. ',
    ),
  ),
  Subnets: type(SubnetsSchema).and(
    type('unknown').describe(
      'The ID for each subnet being used in your private VPC. This subnet is a subset of the a range of IPv4 addresses used by the VPC and is specific to a given availability zone in the VPC’s Region. This ID number is preceded by "subnet-", for instance: "subnet-04ccf456919e69055". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">VPCs and Subnets</a>. ',
    ),
  ),
})
  .describe(
    ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for the job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
  )
  .configure({ ref: 'VpcConfig' })

export type VpcConfig = typeof VpcConfigSchema.infer

export const DocumentClassifierModeSchema = type("'MULTI_CLASS' | 'MULTI_LABEL'").configure({
  ref: 'DocumentClassifierMode',
})

export type DocumentClassifierMode = typeof DocumentClassifierModeSchema.infer

export const PolicySchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
  .configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const CreateDocumentClassifierRequestSchema = type({
  DocumentClassifierName: type(ComprehendArnNameSchema).and(
    type('unknown').describe('The name of the document classifier.'),
  ),
  'VersionName?': type(VersionNameSchema).and(
    type('unknown').describe(
      'The version name given to the newly created classifier. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the Amazon Web Services account/Amazon Web Services Region.',
    ),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the document classifier. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
    ),
  ),
  InputDataConfig: type(DocumentClassifierInputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  'OutputDataConfig?': type(DocumentClassifierOutputDataConfigSchema).and(
    type('unknown').describe(
      'Specifies the location for the output files from a custom classifier job. This parameter is required for a request that creates a native classifier model.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Mode?': type(DocumentClassifierModeSchema).and(
    type('unknown').describe(
      'Indicates the mode in which the classifier will be trained. The classifier can be trained in multi-class mode, which identifies one and only one class for each document, or multi-label mode, which identifies one or more labels for each document. In multi-label mode, multiple labels for an individual document are separated by a delimiter. The default delimiter between labels is a pipe (|).',
    ),
  ),
  'ModelKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'ModelPolicy?': type(PolicySchema).and(
    type('unknown').describe(
      '<p>The resource-based policy to attach to your custom document classifier model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your policy as a JSON body that you enter as a UTF-8 encoded string without line breaks. To provide valid JSON, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
    ),
  ),
}).configure({ ref: 'CreateDocumentClassifierRequest' })

export type CreateDocumentClassifierRequest = typeof CreateDocumentClassifierRequestSchema.infer

export const KmsKeyValidationExceptionSchema = type('unknown').configure({
  ref: 'KmsKeyValidationException',
})

export type KmsKeyValidationException = typeof KmsKeyValidationExceptionSchema.infer

export const ComprehendEndpointArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier-endpoint|entity-recognizer-endpoint)\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ComprehendEndpointArn' })

export type ComprehendEndpointArn = typeof ComprehendEndpointArnSchema.infer

export const ComprehendModelArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ComprehendModelArn' })

export type ComprehendModelArn = typeof ComprehendModelArnSchema.infer

export const CreateEndpointResponseSchema = type({
  'EndpointArn?': type(ComprehendEndpointArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the endpoint being created.'),
  ),
  'ModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
    ),
  ),
}).configure({ ref: 'CreateEndpointResponse' })

export type CreateEndpointResponse = typeof CreateEndpointResponseSchema.infer

export const ComprehendEndpointNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .configure({ ref: 'ComprehendEndpointName' })

export type ComprehendEndpointName = typeof ComprehendEndpointNameSchema.infer

export const InferenceUnitsIntegerSchema = type('number.integer >= 1').configure({
  ref: 'InferenceUnitsInteger',
})

export type InferenceUnitsInteger = typeof InferenceUnitsIntegerSchema.infer

export const CreateEndpointRequestSchema = type({
  EndpointName: type(ComprehendEndpointNameSchema).and(
    type('unknown').describe(
      'This is the descriptive suffix that becomes part of the <code>EndpointArn</code> used for all subsequent requests to this resource. ',
    ),
  ),
  'ModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the model to which the endpoint will be attached.',
    ),
  ),
  DesiredInferenceUnits: type(InferenceUnitsIntegerSchema).and(
    type('unknown').describe(
      ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'An idempotency token provided by the customer. If this token matches a previous endpoint creation request, Amazon Comprehend will not return a <code>ResourceInUseException</code>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the endpoint. A tag is a key-value pair that adds metadata to the endpoint. For example, a tag with "Sales" as the key might be added to an endpoint to indicate its use by the sales department. ',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the flywheel to which the endpoint will be attached.',
    ),
  ),
}).configure({ ref: 'CreateEndpointRequest' })

export type CreateEndpointRequest = typeof CreateEndpointRequestSchema.infer

export const EntityRecognizerArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EntityRecognizerArn' })

export type EntityRecognizerArn = typeof EntityRecognizerArnSchema.infer

export const CreateEntityRecognizerResponseSchema = type({
  'EntityRecognizerArn?': type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
    ),
  ),
}).configure({ ref: 'CreateEntityRecognizerResponse' })

export type CreateEntityRecognizerResponse = typeof CreateEntityRecognizerResponseSchema.infer

export const EntityRecognizerDataFormatSchema = type(
  "'COMPREHEND_CSV' | 'AUGMENTED_MANIFEST'",
).configure({ ref: 'EntityRecognizerDataFormat' })

export type EntityRecognizerDataFormat = typeof EntityRecognizerDataFormatSchema.infer

export const EntityTypeNameSchema = type('string')
  .and(/^(?![^\n\r\t,]*\\n|\\r|\\t)[^\n\r\t,]+$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'EntityTypeName' })

export type EntityTypeName = typeof EntityTypeNameSchema.infer

export const EntityTypesListItemSchema = type({
  Type: type(EntityTypeNameSchema).and(
    type('unknown').describe(
      '<p>An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.</p> <p>Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break, \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma).</p>',
    ),
  ),
})
  .describe(
    'An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.',
  )
  .configure({ ref: 'EntityTypesListItem' })

export type EntityTypesListItem = typeof EntityTypesListItemSchema.infer

export const EntityTypesListSchema = type(EntityTypesListItemSchema)
  .array()
  .configure({ ref: 'EntityTypesList' })

export type EntityTypesList = typeof EntityTypesListSchema.infer

export const EntityRecognizerDocumentsSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
    ),
  ),
  'TestS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      ' Specifies the Amazon S3 location where the test documents for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling.',
    ),
  ),
  'InputFormat?': type(InputFormatSchema).and(
    type('unknown').describe(
      ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
    ),
  ),
})
  .describe('Describes the training documents submitted with an entity recognizer.')
  .configure({ ref: 'EntityRecognizerDocuments' })

export type EntityRecognizerDocuments = typeof EntityRecognizerDocumentsSchema.infer

export const EntityRecognizerAnnotationsSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      ' Specifies the Amazon S3 location where the annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
    ),
  ),
  'TestS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      ' Specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
    ),
  ),
})
  .describe('Describes the annotations associated with a entity recognizer.')
  .configure({ ref: 'EntityRecognizerAnnotations' })

export type EntityRecognizerAnnotations = typeof EntityRecognizerAnnotationsSchema.infer

export const EntityRecognizerEntityListSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      'Specifies the Amazon S3 location where the entity list is located. The URI must be in the same Region as the API endpoint that you are calling.',
    ),
  ),
})
  .describe('Describes the entity list submitted with an entity recognizer.')
  .configure({ ref: 'EntityRecognizerEntityList' })

export type EntityRecognizerEntityList = typeof EntityRecognizerEntityListSchema.infer

export const EntityRecognizerAugmentedManifestsListSchema = type(AugmentedManifestsListItemSchema)
  .array()
  .configure({ ref: 'EntityRecognizerAugmentedManifestsList' })

export type EntityRecognizerAugmentedManifestsList =
  typeof EntityRecognizerAugmentedManifestsListSchema.infer

export const EntityRecognizerInputDataConfigSchema = type({
  'DataFormat?': type(EntityRecognizerDataFormatSchema).and(
    type('unknown').describe(
      "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A CSV file that supplements your training documents. The CSV file contains information about the custom entities that your trained model will detect. The required format of the file depends on whether you are providing annotations or an entity list.</p> <p>If you use this value, you must provide your CSV file by using either the <code>Annotations</code> or <code>EntityList</code> parameters. You must provide your training documents by using the <code>Documents</code> parameter.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its labels. Each label annotates a named entity in the training document. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
    ),
  ),
  EntityTypes: type(EntityTypesListSchema).and(
    type('unknown').describe(
      "<p>The entity types in the labeled training data that Amazon Comprehend uses to train the custom entity recognizer. Any entity types that you don't specify are ignored.</p> <p>A maximum of 25 entity types can be used at one time to train an entity recognizer. Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break), \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma). </p>",
    ),
  ),
  'Documents?': type(EntityRecognizerDocumentsSchema).and(
    type('unknown').describe(
      '<p>The S3 location of the folder that contains the training documents for your custom entity recognizer.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
    ),
  ),
  'Annotations?': type(EntityRecognizerAnnotationsSchema).and(
    type('unknown').describe(
      'The S3 location of the CSV file that annotates your training documents.',
    ),
  ),
  'EntityList?': type(EntityRecognizerEntityListSchema).and(
    type('unknown').describe(
      'The S3 location of the CSV file that has the entity list for your custom entity recognizer.',
    ),
  ),
  'AugmentedManifests?': type(EntityRecognizerAugmentedManifestsListSchema).and(
    type('unknown').describe(
      '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
    ),
  ),
})
  .describe('Specifies the format and location of the input data.')
  .configure({ ref: 'EntityRecognizerInputDataConfig' })

export type EntityRecognizerInputDataConfig = typeof EntityRecognizerInputDataConfigSchema.infer

export const CreateEntityRecognizerRequestSchema = type({
  RecognizerName: type(ComprehendArnNameSchema).and(
    type('unknown').describe(
      'The name given to the newly created recognizer. Recognizer names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The name must be unique in the account/Region.',
    ),
  ),
  'VersionName?': type(VersionNameSchema).and(
    type('unknown').describe(
      'The version name given to the newly created recognizer. Version names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same recognizer name in the account/Region.',
    ),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the entity recognizer. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
    ),
  ),
  InputDataConfig: type(EntityRecognizerInputDataConfigSchema).and(
    type('unknown').describe(
      'Specifies the format and location of the input data. The S3 bucket containing the input data must be located in the same Region as the entity recognizer being created. ',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      ' You can specify any of the following languages: English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), German ("de"), or Portuguese ("pt"). If you plan to use this entity recognizer with PDF, Word, or image input files, you must specify English as the language. All training documents must be in the same language.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'ModelKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'ModelPolicy?': type(PolicySchema).and(
    type('unknown').describe(
      '<p>The JSON resource-based policy to attach to your custom entity recognizer model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
    ),
  ),
}).configure({ ref: 'CreateEntityRecognizerRequest' })

export type CreateEntityRecognizerRequest = typeof CreateEntityRecognizerRequestSchema.infer

export const CreateFlywheelResponseSchema = type({
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel.'),
  ),
  'ActiveModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the active model version.'),
  ),
}).configure({ ref: 'CreateFlywheelResponse' })

export type CreateFlywheelResponse = typeof CreateFlywheelResponseSchema.infer

export const LabelListItemSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
  .configure({ ref: 'LabelListItem' })

export type LabelListItem = typeof LabelListItemSchema.infer

export const LabelsListSchema = type(type(LabelListItemSchema).array())
  .and(type('unknown[] <= 1000'))
  .configure({ ref: 'LabelsList' })

export type LabelsList = typeof LabelsListSchema.infer

export const DocumentClassificationConfigSchema = type({
  Mode: type(DocumentClassifierModeSchema).and(
    type('unknown').describe(
      'Classification mode indicates whether the documents are <code>MULTI_CLASS</code> or <code>MULTI_LABEL</code>.',
    ),
  ),
  'Labels?': type(LabelsListSchema).and(
    type('unknown').describe('One or more labels to associate with the custom classifier.'),
  ),
})
  .describe('Configuration required for a custom classification model.')
  .configure({ ref: 'DocumentClassificationConfig' })

export type DocumentClassificationConfig = typeof DocumentClassificationConfigSchema.infer

export const EntityRecognitionConfigSchema = type({
  EntityTypes: type(EntityTypesListSchema).and(
    type('unknown').describe('Up to 25 entity types that the model is trained to recognize.'),
  ),
})
  .describe('Configuration required for an entity recognition model.')
  .configure({ ref: 'EntityRecognitionConfig' })

export type EntityRecognitionConfig = typeof EntityRecognitionConfigSchema.infer

export const TaskConfigSchema = type({
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe('Language code for the language that the model supports.'),
  ),
  'DocumentClassificationConfig?': type(DocumentClassificationConfigSchema).and(
    type('unknown').describe('Configuration required for a classification model.'),
  ),
  'EntityRecognitionConfig?': type(EntityRecognitionConfigSchema).and(
    type('unknown').describe('Configuration required for an entity recognition model.'),
  ),
})
  .describe('Configuration about the custom classifier associated with the flywheel.')
  .configure({ ref: 'TaskConfig' })

export type TaskConfig = typeof TaskConfigSchema.infer

export const ModelTypeSchema = type("'DOCUMENT_CLASSIFIER' | 'ENTITY_RECOGNIZER'").configure({
  ref: 'ModelType',
})

export type ModelType = typeof ModelTypeSchema.infer

export const FlywheelS3UriSchema = type('string')
  .and(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'FlywheelS3Uri' })

export type FlywheelS3Uri = typeof FlywheelS3UriSchema.infer

export const DataSecurityConfigSchema = type({
  'ModelKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'ID for the KMS key that Amazon Comprehend uses to encrypt the volume.',
    ),
  ),
  'DataLakeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'ID for the KMS key that Amazon Comprehend uses to encrypt the data in the data lake.',
    ),
  ),
  'VpcConfig?': VpcConfigSchema,
})
  .describe('Data security configuration.')
  .configure({ ref: 'DataSecurityConfig' })

export type DataSecurityConfig = typeof DataSecurityConfigSchema.infer

export const CreateFlywheelRequestSchema = type({
  FlywheelName: type(ComprehendArnNameSchema).and(
    type('unknown').describe('Name for the flywheel.'),
  ),
  'ActiveModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'To associate an existing model with the flywheel, specify the Amazon Resource Number (ARN) of the model version.',
    ),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend the permissions required to access the flywheel data in the data lake.',
    ),
  ),
  'TaskConfig?': type(TaskConfigSchema).and(
    type('unknown').describe(
      'Configuration about the custom classifier associated with the flywheel.',
    ),
  ),
  'ModelType?': type(ModelTypeSchema).and(type('unknown').describe('The model type.')),
  DataLakeS3Uri: type(FlywheelS3UriSchema).and(
    type('unknown').describe(
      'Enter the S3 location for the data lake. You can specify a new S3 bucket or a new folder of an existing S3 bucket. The flywheel creates the data lake at this location.',
    ),
  ),
  'DataSecurityConfig?': type(DataSecurityConfigSchema).and(
    type('unknown').describe('Data security configurations.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to associate with this flywheel.'),
  ),
}).configure({ ref: 'CreateFlywheelRequest' })

export type CreateFlywheelRequest = typeof CreateFlywheelRequestSchema.infer

export const DeleteDocumentClassifierResponseSchema = type({}).configure({
  ref: 'DeleteDocumentClassifierResponse',
})

export type DeleteDocumentClassifierResponse = typeof DeleteDocumentClassifierResponseSchema.infer

export const DeleteDocumentClassifierRequestSchema = type({
  DocumentClassifierArn: type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the document classifier. ',
    ),
  ),
}).configure({ ref: 'DeleteDocumentClassifierRequest' })

export type DeleteDocumentClassifierRequest = typeof DeleteDocumentClassifierRequestSchema.infer

export const DeleteEndpointResponseSchema = type({}).configure({ ref: 'DeleteEndpointResponse' })

export type DeleteEndpointResponse = typeof DeleteEndpointResponseSchema.infer

export const DeleteEndpointRequestSchema = type({
  EndpointArn: type(ComprehendEndpointArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the endpoint being deleted.'),
  ),
}).configure({ ref: 'DeleteEndpointRequest' })

export type DeleteEndpointRequest = typeof DeleteEndpointRequestSchema.infer

export const DeleteEntityRecognizerResponseSchema = type({}).configure({
  ref: 'DeleteEntityRecognizerResponse',
})

export type DeleteEntityRecognizerResponse = typeof DeleteEntityRecognizerResponseSchema.infer

export const DeleteEntityRecognizerRequestSchema = type({
  EntityRecognizerArn: type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
    ),
  ),
}).configure({ ref: 'DeleteEntityRecognizerRequest' })

export type DeleteEntityRecognizerRequest = typeof DeleteEntityRecognizerRequestSchema.infer

export const DeleteFlywheelResponseSchema = type({}).configure({ ref: 'DeleteFlywheelResponse' })

export type DeleteFlywheelResponse = typeof DeleteFlywheelResponseSchema.infer

export const DeleteFlywheelRequestSchema = type({
  FlywheelArn: type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel to delete.'),
  ),
}).configure({ ref: 'DeleteFlywheelRequest' })

export type DeleteFlywheelRequest = typeof DeleteFlywheelRequestSchema.infer

export const DeleteResourcePolicyResponseSchema = type({}).configure({
  ref: 'DeleteResourcePolicyResponse',
})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const PolicyRevisionIdSchema = type('string')
  .and(/[0-9A-Fa-f]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'PolicyRevisionId' })

export type PolicyRevisionId = typeof PolicyRevisionIdSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  ResourceArn: type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom model version that has the policy to delete.',
    ),
  ),
  'PolicyRevisionId?': type(PolicyRevisionIdSchema).and(
    type('unknown').describe('The revision ID of the policy to delete.'),
  ),
}).configure({ ref: 'DeleteResourcePolicyRequest' })

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DatasetStatusSchema = type("'CREATING' | 'COMPLETED' | 'FAILED'").configure({
  ref: 'DatasetStatus',
})

export type DatasetStatus = typeof DatasetStatusSchema.infer

export const AnyLengthStringSchema = type('string').configure({ ref: 'AnyLengthString' })

export type AnyLengthString = typeof AnyLengthStringSchema.infer

export const NumberOfDocumentsSchema = type('number.integer').configure({
  ref: 'NumberOfDocuments',
})

export type NumberOfDocuments = typeof NumberOfDocumentsSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const DatasetPropertiesSchema = type({
  'DatasetArn?': type(ComprehendDatasetArnSchema).and(
    type('unknown').describe('The ARN of the dataset.'),
  ),
  'DatasetName?': type(ComprehendArnNameSchema).and(
    type('unknown').describe('The name of the dataset.'),
  ),
  'DatasetType?': type(DatasetTypeSchema).and(
    type('unknown').describe('The dataset type (training data or test data).'),
  ),
  'DatasetS3Uri?': type(S3UriSchema).and(
    type('unknown').describe('The S3 URI where the dataset is stored.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Description of the dataset.'),
  ),
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe(
      'The dataset status. While the system creates the dataset, the status is <code>CREATING</code>. When the dataset is ready to use, the status changes to <code>COMPLETED</code>. ',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of the dataset.'),
  ),
  'NumberOfDocuments?': type(NumberOfDocumentsSchema).and(
    type('unknown').describe('The number of documents in the dataset.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('Creation time of the dataset.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time when the data from the dataset becomes available in the data lake.',
    ),
  ),
})
  .describe('Properties associated with the dataset.')
  .configure({ ref: 'DatasetProperties' })

export type DatasetProperties = typeof DatasetPropertiesSchema.infer

export const DescribeDatasetResponseSchema = type({
  'DatasetProperties?': type(DatasetPropertiesSchema).and(
    type('unknown').describe('The dataset properties.'),
  ),
}).configure({ ref: 'DescribeDatasetResponse' })

export type DescribeDatasetResponse = typeof DescribeDatasetResponseSchema.infer

export const DescribeDatasetRequestSchema = type({
  DatasetArn: type(ComprehendDatasetArnSchema).and(
    type('unknown').describe('The ARN of the dataset.'),
  ),
}).configure({ ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = typeof DescribeDatasetRequestSchema.infer

export const JobIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'JobId' })

export type JobId = typeof JobIdSchema.infer

export const ComprehendArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-]{1,64}\/[a-zA-Z0-9](-*[a-zA-Z0-9])*((\/dataset\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)|(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*))?/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ComprehendArn' })

export type ComprehendArn = typeof ComprehendArnSchema.infer

export const JobNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'JobName' })

export type JobName = typeof JobNameSchema.infer

export const JobStatusSchema = type(
  "'SUBMITTED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'STOP_REQUESTED' | 'STOPPED'",
).configure({ ref: 'JobStatus' })

export type JobStatus = typeof JobStatusSchema.infer

export const InputDataConfigSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 URI for the input data. The URI must be in same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of data files. </p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p>',
    ),
  ),
  'InputFormat?': type(InputFormatSchema).and(
    type('unknown').describe(
      '<p>Specifies how the text in an input file should be processed:</p> <ul> <li> <p> <code>ONE_DOC_PER_FILE</code> - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers.</p> </li> <li> <p> <code>ONE_DOC_PER_LINE</code> - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.</p> </li> </ul>',
    ),
  ),
  'DocumentReaderConfig?': type(DocumentReaderConfigSchema).and(
    type('unknown').describe(
      'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
    ),
  ),
})
  .describe(
    'The input properties for an inference job. The document reader config field applies only to non-text inputs for custom analysis.',
  )
  .configure({ ref: 'InputDataConfig' })

export type InputDataConfig = typeof InputDataConfigSchema.infer

export const OutputDataConfigSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      '<p>When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output file.</p> <p>When the topic detection job is finished, the service creates an output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the ouput of the operation.</p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('<p>Provides configuration parameters for the output of inference jobs.</p> <p/>')
  .configure({ ref: 'OutputDataConfig' })

export type OutputDataConfig = typeof OutputDataConfigSchema.infer

export const DocumentClassificationJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the document classification job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned to the document classification job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the document classification job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of the job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the document classification job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the document classification job completed.'),
  ),
  'DocumentClassifierArn?': type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the document classifier. ',
    ),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the document classification job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the document classification job.',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel'),
  ),
})
  .describe('Provides information about a document classification job.')
  .configure({ ref: 'DocumentClassificationJobProperties' })

export type DocumentClassificationJobProperties =
  typeof DocumentClassificationJobPropertiesSchema.infer

export const DescribeDocumentClassificationJobResponseSchema = type({
  'DocumentClassificationJobProperties?': type(DocumentClassificationJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that describes the properties associated with the document classification job.',
    ),
  ),
}).configure({ ref: 'DescribeDocumentClassificationJobResponse' })

export type DescribeDocumentClassificationJobResponse =
  typeof DescribeDocumentClassificationJobResponseSchema.infer

export const DescribeDocumentClassificationJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend generated for the job. The <code>StartDocumentClassificationJob</code> operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribeDocumentClassificationJobRequest' })

export type DescribeDocumentClassificationJobRequest =
  typeof DescribeDocumentClassificationJobRequestSchema.infer

export const JobNotFoundExceptionSchema = type('unknown').configure({ ref: 'JobNotFoundException' })

export type JobNotFoundException = typeof JobNotFoundExceptionSchema.infer

export const ModelStatusSchema = type(
  "'SUBMITTED' | 'TRAINING' | 'DELETING' | 'STOP_REQUESTED' | 'STOPPED' | 'IN_ERROR' | 'TRAINED' | 'TRAINED_WITH_WARNING'",
).configure({ ref: 'ModelStatus' })

export type ModelStatus = typeof ModelStatusSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const ClassifierEvaluationMetricsSchema = type({
  'Accuracy?': type(DoubleSchema).and(
    type('unknown').describe(
      'The fraction of the labels that were correct recognized. It is computed by dividing the number of labels in the test documents that were correctly recognized by the total number of labels in the test documents.',
    ),
  ),
  'Precision?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of the usefulness of the classifier results in the test data. High precision means that the classifier returned substantially more relevant results than irrelevant ones.',
    ),
  ),
  'Recall?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. ',
    ),
  ),
  'F1Score?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how accurate the classifier results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
    ),
  ),
  'MicroPrecision?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. Unlike the Precision metric which comes from averaging the precision of all available labels, this is based on the overall score of all precision scores added together.',
    ),
  ),
  'MicroRecall?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. Specifically, this indicates how many of the correct categories in the text that the model can predict. It is a percentage of correct categories in the text that can found. Instead of averaging the recall scores of all labels (as with Recall), micro Recall is based on the overall score of all recall scores added together.',
    ),
  ),
  'MicroF1Score?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how accurate the classifier results are for the test data. It is a combination of the <code>Micro Precision</code> and <code>Micro Recall</code> values. The <code>Micro F1Score</code> is the harmonic mean of the two scores. The highest score is 1, and the worst score is 0.',
    ),
  ),
  'HammingLoss?': type(DoubleSchema).and(
    type('unknown').describe(
      'Indicates the fraction of labels that are incorrectly predicted. Also seen as the fraction of wrong labels compared to the total number of labels. Scores closer to zero are better.',
    ),
  ),
})
  .describe(
    'Describes the result metrics for the test data associated with an documentation classifier.',
  )
  .configure({ ref: 'ClassifierEvaluationMetrics' })

export type ClassifierEvaluationMetrics = typeof ClassifierEvaluationMetricsSchema.infer

export const ClassifierMetadataSchema = type({
  'NumberOfLabels?': type(IntegerSchema).and(
    type('unknown').describe('The number of labels in the input data. '),
  ),
  'NumberOfTrainedDocuments?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of documents in the input data that were used to train the classifier. Typically this is 80 to 90 percent of the input documents.',
    ),
  ),
  'NumberOfTestDocuments?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of documents in the input data that were used to test the classifier. Typically this is 10 to 20 percent of the input documents, up to 10,000 documents.',
    ),
  ),
  'EvaluationMetrics?': type(ClassifierEvaluationMetricsSchema).and(
    type('unknown').describe(
      ' Describes the result metrics for the test data associated with an documentation classifier.',
    ),
  ),
})
  .describe('Provides information about a document classifier.')
  .configure({ ref: 'ClassifierMetadata' })

export type ClassifierMetadata = typeof ClassifierMetadataSchema.infer

export const DocumentClassifierPropertiesSchema = type({
  'DocumentClassifierArn?': type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the document classifier.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language code for the language of the documents that the classifier was trained on.',
    ),
  ),
  'Status?': type(ModelStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the document classifier. If the status is <code>TRAINED</code> the classifier is ready to use. If the status is <code>TRAINED_WITH_WARNINGS</code> the classifier training succeeded, but you should review the warnings returned in the <code>CreateDocumentClassifier</code> response.</p> <p> If the status is <code>FAILED</code> you can see additional information about why the classifier wasn't trained in the <code>Message</code> field.</p>",
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('Additional information about the status of the classifier.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the document classifier was submitted for training.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that training the document classifier completed.'),
  ),
  'TrainingStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the time when the training starts on documentation classifiers. You are billed for the time interval between this time and the value of TrainingEndTime. ',
    ),
  ),
  'TrainingEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that training of the document classifier was completed. Indicates the time when the training completes on documentation classifiers. You are billed for the time interval between this time and the value of TrainingStartTime.',
    ),
  ),
  'InputDataConfig?': type(DocumentClassifierInputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the document classifier for training.',
    ),
  ),
  'OutputDataConfig?': type(DocumentClassifierOutputDataConfigSchema).and(
    type('unknown').describe(
      ' Provides output results configuration parameters for custom classifier jobs.',
    ),
  ),
  'ClassifierMetadata?': type(ClassifierMetadataSchema).and(
    type('unknown').describe(
      'Information about the document classifier, including the number of documents used for training the classifier, the number of documents used for test the classifier, and an accuracy rating.',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Mode?': type(DocumentClassifierModeSchema).and(
    type('unknown').describe(
      'Indicates the mode in which the specific classifier was trained. This also indicates the format of input documents and the format of the confusion matrix. Each classifier can only be trained in one mode and this cannot be changed once the classifier is trained.',
    ),
  ),
  'ModelKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VersionName?': type(VersionNameSchema).and(
    type('unknown').describe('The version name that you assigned to the document classifier.'),
  ),
  'SourceModelArn?': type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the document classifier model in your Amazon Web Services account.',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel'),
  ),
})
  .describe('Provides information about a document classifier.')
  .configure({ ref: 'DocumentClassifierProperties' })

export type DocumentClassifierProperties = typeof DocumentClassifierPropertiesSchema.infer

export const DescribeDocumentClassifierResponseSchema = type({
  'DocumentClassifierProperties?': type(DocumentClassifierPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a document classifier.',
    ),
  ),
}).configure({ ref: 'DescribeDocumentClassifierResponse' })

export type DescribeDocumentClassifierResponse =
  typeof DescribeDocumentClassifierResponseSchema.infer

export const DescribeDocumentClassifierRequestSchema = type({
  DocumentClassifierArn: type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the document classifier. The <code>CreateDocumentClassifier</code> operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribeDocumentClassifierRequest' })

export type DescribeDocumentClassifierRequest = typeof DescribeDocumentClassifierRequestSchema.infer

export const DominantLanguageDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the dominant language detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned to the dominant language detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the dominant language detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description for the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the dominant language detection job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the dominant language detection job completed.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the dominant language detection job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the dominant language detection job.',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
})
  .describe('Provides information about a dominant language detection job.')
  .configure({ ref: 'DominantLanguageDetectionJobProperties' })

export type DominantLanguageDetectionJobProperties =
  typeof DominantLanguageDetectionJobPropertiesSchema.infer

export const DescribeDominantLanguageDetectionJobResponseSchema = type({
  'DominantLanguageDetectionJobProperties?': type(DominantLanguageDetectionJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a dominant language detection job.',
    ),
  ),
}).configure({ ref: 'DescribeDominantLanguageDetectionJobResponse' })

export type DescribeDominantLanguageDetectionJobResponse =
  typeof DescribeDominantLanguageDetectionJobResponseSchema.infer

export const DescribeDominantLanguageDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend generated for the job. The <code>StartDominantLanguageDetectionJob</code> operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribeDominantLanguageDetectionJobRequest' })

export type DescribeDominantLanguageDetectionJobRequest =
  typeof DescribeDominantLanguageDetectionJobRequestSchema.infer

export const EndpointStatusSchema = type(
  "'CREATING' | 'DELETING' | 'FAILED' | 'IN_SERVICE' | 'UPDATING'",
).configure({ ref: 'EndpointStatus' })

export type EndpointStatus = typeof EndpointStatusSchema.infer

export const EndpointPropertiesSchema = type({
  'EndpointArn?': type(ComprehendEndpointArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the endpoint.'),
  ),
  'Status?': type(EndpointStatusSchema).and(
    type('unknown').describe(
      'Specifies the status of the endpoint. Because the endpoint updates and creation are asynchronous, so customers will need to wait for the endpoint to be <code>Ready</code> status before making inference requests.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe(
      'Specifies a reason for failure in cases of <code>Failed</code> status.',
    ),
  ),
  'ModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
    ),
  ),
  'DesiredModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'ARN of the new model to use for updating an existing endpoint. This ARN is going to be different from the model ARN when the update is in progress',
    ),
  ),
  'DesiredInferenceUnits?': type(InferenceUnitsIntegerSchema).and(
    type('unknown').describe(
      'The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
    ),
  ),
  'CurrentInferenceUnits?': type(InferenceUnitsIntegerSchema).and(
    type('unknown').describe(
      'The number of inference units currently used by the model using this endpoint.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The creation date and time of the endpoint.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the endpoint was last modified.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
    ),
  ),
  'DesiredDataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'Data access role ARN to use in case the new model is encrypted with a customer KMS key.',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel'),
  ),
})
  .describe(
    'Specifies information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
  )
  .configure({ ref: 'EndpointProperties' })

export type EndpointProperties = typeof EndpointPropertiesSchema.infer

export const DescribeEndpointResponseSchema = type({
  'EndpointProperties?': type(EndpointPropertiesSchema).and(
    type('unknown').describe('Describes information associated with the specific endpoint.'),
  ),
}).configure({ ref: 'DescribeEndpointResponse' })

export type DescribeEndpointResponse = typeof DescribeEndpointResponseSchema.infer

export const DescribeEndpointRequestSchema = type({
  EndpointArn: type(ComprehendEndpointArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the endpoint being described.'),
  ),
}).configure({ ref: 'DescribeEndpointRequest' })

export type DescribeEndpointRequest = typeof DescribeEndpointRequestSchema.infer

export const EntitiesDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the entities detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned the entities detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the entities detection job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the entities detection job completed'),
  ),
  'EntityRecognizerArn?': type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
    ),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the entities detection job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the entities detection job. ',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the flywheel associated with this job.',
    ),
  ),
})
  .describe('Provides information about an entities detection job.')
  .configure({ ref: 'EntitiesDetectionJobProperties' })

export type EntitiesDetectionJobProperties = typeof EntitiesDetectionJobPropertiesSchema.infer

export const DescribeEntitiesDetectionJobResponseSchema = type({
  'EntitiesDetectionJobProperties?': type(EntitiesDetectionJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with an entities detection job.',
    ),
  ),
}).configure({ ref: 'DescribeEntitiesDetectionJobResponse' })

export type DescribeEntitiesDetectionJobResponse =
  typeof DescribeEntitiesDetectionJobResponseSchema.infer

export const DescribeEntitiesDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend generated for the job. The <code>StartEntitiesDetectionJob</code> operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribeEntitiesDetectionJobRequest' })

export type DescribeEntitiesDetectionJobRequest =
  typeof DescribeEntitiesDetectionJobRequestSchema.infer

export const EntityRecognizerEvaluationMetricsSchema = type({
  'Precision?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
    ),
  ),
  'Recall?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how complete the recognizer results are for the test data. High recall means that the recognizer returned most of the relevant results.',
    ),
  ),
  'F1Score?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how accurate the recognizer results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. For plain text entity recognizer models, the range is 0 to 100, where 100 is the best score. For PDF/Word entity recognizer models, the range is 0 to 1, where 1 is the best score. ',
    ),
  ),
})
  .describe('Detailed information about the accuracy of an entity recognizer. ')
  .configure({ ref: 'EntityRecognizerEvaluationMetrics' })

export type EntityRecognizerEvaluationMetrics = typeof EntityRecognizerEvaluationMetricsSchema.infer

export const EntityTypesEvaluationMetricsSchema = type({
  'Precision?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of the usefulness of the recognizer results for a specific entity type in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
    ),
  ),
  'Recall?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how complete the recognizer results are for a specific entity type in the test data. High recall means that the recognizer returned most of the relevant results.',
    ),
  ),
  'F1Score?': type(DoubleSchema).and(
    type('unknown').describe(
      'A measure of how accurate the recognizer results are for a specific entity type in the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
    ),
  ),
})
  .describe(
    'Detailed information about the accuracy of an entity recognizer for a specific entity type. ',
  )
  .configure({ ref: 'EntityTypesEvaluationMetrics' })

export type EntityTypesEvaluationMetrics = typeof EntityTypesEvaluationMetricsSchema.infer

export const EntityRecognizerMetadataEntityTypesListItemSchema = type({
  'Type?': type(AnyLengthStringSchema).and(
    type('unknown').describe(
      'Type of entity from the list of entity types in the metadata of an entity recognizer. ',
    ),
  ),
  'EvaluationMetrics?': type(EntityTypesEvaluationMetricsSchema).and(
    type('unknown').describe(
      'Detailed information about the accuracy of the entity recognizer for a specific item on the list of entity types. ',
    ),
  ),
  'NumberOfTrainMentions?': type(IntegerSchema).and(
    type('unknown').describe(
      'Indicates the number of times the given entity type was seen in the training data. ',
    ),
  ),
})
  .describe(
    'Individual item from the list of entity types in the metadata of an entity recognizer.',
  )
  .configure({ ref: 'EntityRecognizerMetadataEntityTypesListItem' })

export type EntityRecognizerMetadataEntityTypesListItem =
  typeof EntityRecognizerMetadataEntityTypesListItemSchema.infer

export const EntityRecognizerMetadataEntityTypesListSchema = type(
  EntityRecognizerMetadataEntityTypesListItemSchema,
)
  .array()
  .configure({ ref: 'EntityRecognizerMetadataEntityTypesList' })

export type EntityRecognizerMetadataEntityTypesList =
  typeof EntityRecognizerMetadataEntityTypesListSchema.infer

export const EntityRecognizerMetadataSchema = type({
  'NumberOfTrainedDocuments?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of documents in the input data that were used to train the entity recognizer. Typically this is 80 to 90 percent of the input documents.',
    ),
  ),
  'NumberOfTestDocuments?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of documents in the input data that were used to test the entity recognizer. Typically this is 10 to 20 percent of the input documents.',
    ),
  ),
  'EvaluationMetrics?': type(EntityRecognizerEvaluationMetricsSchema).and(
    type('unknown').describe('Detailed information about the accuracy of an entity recognizer.'),
  ),
  'EntityTypes?': type(EntityRecognizerMetadataEntityTypesListSchema).and(
    type('unknown').describe('Entity types from the metadata of an entity recognizer.'),
  ),
})
  .describe('Detailed information about an entity recognizer.')
  .configure({ ref: 'EntityRecognizerMetadata' })

export type EntityRecognizerMetadata = typeof EntityRecognizerMetadataSchema.infer

export const EntityRecognizerOutputDataConfigSchema = type({
  'FlywheelStatsS3Prefix?': type(S3UriSchema).and(
    type('unknown').describe(
      'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
    ),
  ),
})
  .describe('Output data configuration.')
  .configure({ ref: 'EntityRecognizerOutputDataConfig' })

export type EntityRecognizerOutputDataConfig = typeof EntityRecognizerOutputDataConfigSchema.infer

export const EntityRecognizerPropertiesSchema = type({
  'EntityRecognizerArn?': type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      ' The language of the input documents. All documents must be in the same language. Only English ("en") is currently supported.',
    ),
  ),
  'Status?': type(ModelStatusSchema).and(
    type('unknown').describe('Provides the status of the entity recognizer.'),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe(' A description of the status of the recognizer.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the recognizer was submitted for processing.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the recognizer creation completed.'),
  ),
  'TrainingStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that training of the entity recognizer started.'),
  ),
  'TrainingEndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that training of the entity recognizer was completed.'),
  ),
  'InputDataConfig?': type(EntityRecognizerInputDataConfigSchema).and(
    type('unknown').describe('The input data properties of an entity recognizer.'),
  ),
  'RecognizerMetadata?': type(EntityRecognizerMetadataSchema).and(
    type('unknown').describe(' Provides information about an entity recognizer.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'ModelKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VersionName?': type(VersionNameSchema).and(
    type('unknown').describe('The version name you assigned to the entity recognizer.'),
  ),
  'SourceModelArn?': type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the entity recognizer model in your Amazon Web Services account.',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel'),
  ),
  'OutputDataConfig?': type(EntityRecognizerOutputDataConfigSchema).and(
    type('unknown').describe('Output data configuration.'),
  ),
})
  .describe('Describes information about an entity recognizer.')
  .configure({ ref: 'EntityRecognizerProperties' })

export type EntityRecognizerProperties = typeof EntityRecognizerPropertiesSchema.infer

export const DescribeEntityRecognizerResponseSchema = type({
  'EntityRecognizerProperties?': type(EntityRecognizerPropertiesSchema).and(
    type('unknown').describe('Describes information associated with an entity recognizer.'),
  ),
}).configure({ ref: 'DescribeEntityRecognizerResponse' })

export type DescribeEntityRecognizerResponse = typeof DescribeEntityRecognizerResponseSchema.infer

export const DescribeEntityRecognizerRequestSchema = type({
  EntityRecognizerArn: type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
    ),
  ),
}).configure({ ref: 'DescribeEntityRecognizerRequest' })

export type DescribeEntityRecognizerRequest = typeof DescribeEntityRecognizerRequestSchema.infer

export const EventTypeStringSchema = type('string')
  .and(/[A-Z_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .configure({ ref: 'EventTypeString' })

export type EventTypeString = typeof EventTypeStringSchema.infer

export const TargetEventTypesSchema = type(type(EventTypeStringSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'TargetEventTypes' })

export type TargetEventTypes = typeof TargetEventTypesSchema.infer

export const EventsDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the events detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name you assigned the events detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The current status of the events detection job.'),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of the events detection job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the events detection job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the events detection job completed.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the events detection job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the events detection job.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'TargetEventTypes?': type(TargetEventTypesSchema).and(
    type('unknown').describe('The types of events that are detected by the job.'),
  ),
})
  .describe('Provides information about an events detection job.')
  .configure({ ref: 'EventsDetectionJobProperties' })

export type EventsDetectionJobProperties = typeof EventsDetectionJobPropertiesSchema.infer

export const DescribeEventsDetectionJobResponseSchema = type({
  'EventsDetectionJobProperties?': type(EventsDetectionJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with an event detection job.',
    ),
  ),
}).configure({ ref: 'DescribeEventsDetectionJobResponse' })

export type DescribeEventsDetectionJobResponse =
  typeof DescribeEventsDetectionJobResponseSchema.infer

export const DescribeEventsDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the events detection job.'),
  ),
}).configure({ ref: 'DescribeEventsDetectionJobRequest' })

export type DescribeEventsDetectionJobRequest = typeof DescribeEventsDetectionJobRequestSchema.infer

export const FlywheelStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'FAILED'",
).configure({ ref: 'FlywheelStatus' })

export type FlywheelStatus = typeof FlywheelStatusSchema.infer

export const FlywheelIterationIdSchema = type('string')
  .and(/[0-9]{8}T[0-9]{6}Z/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'FlywheelIterationId' })

export type FlywheelIterationId = typeof FlywheelIterationIdSchema.infer

export const FlywheelPropertiesSchema = type({
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel.'),
  ),
  'ActiveModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the active model version.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
    ),
  ),
  'TaskConfig?': type(TaskConfigSchema).and(
    type('unknown').describe(
      'Configuration about the custom classifier associated with the flywheel.',
    ),
  ),
  'DataLakeS3Uri?': type(S3UriSchema).and(
    type('unknown').describe('Amazon S3 URI of the data lake location. '),
  ),
  'DataSecurityConfig?': type(DataSecurityConfigSchema).and(
    type('unknown').describe('Data security configuration.'),
  ),
  'Status?': type(FlywheelStatusSchema).and(
    type('unknown').describe('The status of the flywheel.'),
  ),
  'ModelType?': type(ModelTypeSchema).and(
    type('unknown').describe("Model type of the flywheel's model."),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of the flywheel.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('Creation time of the flywheel.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('Last modified time for the flywheel.'),
  ),
  'LatestFlywheelIteration?': type(FlywheelIterationIdSchema).and(
    type('unknown').describe('The most recent flywheel iteration.'),
  ),
})
  .describe('The flywheel properties.')
  .configure({ ref: 'FlywheelProperties' })

export type FlywheelProperties = typeof FlywheelPropertiesSchema.infer

export const DescribeFlywheelResponseSchema = type({
  'FlywheelProperties?': type(FlywheelPropertiesSchema).and(
    type('unknown').describe('The flywheel properties.'),
  ),
}).configure({ ref: 'DescribeFlywheelResponse' })

export type DescribeFlywheelResponse = typeof DescribeFlywheelResponseSchema.infer

export const DescribeFlywheelRequestSchema = type({
  FlywheelArn: type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel.'),
  ),
}).configure({ ref: 'DescribeFlywheelRequest' })

export type DescribeFlywheelRequest = typeof DescribeFlywheelRequestSchema.infer

export const FlywheelIterationStatusSchema = type(
  "'TRAINING' | 'EVALUATING' | 'COMPLETED' | 'FAILED' | 'STOP_REQUESTED' | 'STOPPED'",
).configure({ ref: 'FlywheelIterationStatus' })

export type FlywheelIterationStatus = typeof FlywheelIterationStatusSchema.infer

export const FlywheelModelEvaluationMetricsSchema = type({
  'AverageF1Score?': type(DoubleSchema).and(
    type('unknown').describe('The average F1 score from the evaluation metrics.'),
  ),
  'AveragePrecision?': type(DoubleSchema).and(
    type('unknown').describe('Average precision metric for the model.'),
  ),
  'AverageRecall?': type(DoubleSchema).and(
    type('unknown').describe('Average recall metric for the model.'),
  ),
  'AverageAccuracy?': type(DoubleSchema).and(
    type('unknown').describe('Average accuracy metric for the model.'),
  ),
})
  .describe('The evaluation metrics associated with the evaluated model.')
  .configure({ ref: 'FlywheelModelEvaluationMetrics' })

export type FlywheelModelEvaluationMetrics = typeof FlywheelModelEvaluationMetricsSchema.infer

export const FlywheelIterationPropertiesSchema = type({
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(type('unknown').describe('<p/>')),
  'FlywheelIterationId?': type(FlywheelIterationIdSchema).and(type('unknown').describe('<p/>')),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The creation start time of the flywheel iteration.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The completion time of this flywheel iteration.'),
  ),
  'Status?': type(FlywheelIterationStatusSchema).and(
    type('unknown').describe('The status of the flywheel iteration.'),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of the flywheel iteration.'),
  ),
  'EvaluatedModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The ARN of the evaluated model associated with this flywheel iteration.',
    ),
  ),
  'EvaluatedModelMetrics?': FlywheelModelEvaluationMetricsSchema,
  'TrainedModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The ARN of the trained model associated with this flywheel iteration.',
    ),
  ),
  'TrainedModelMetrics?': type(FlywheelModelEvaluationMetricsSchema).and(
    type('unknown').describe('The metrics associated with the trained model.'),
  ),
  'EvaluationManifestS3Prefix?': type(S3UriSchema).and(type('unknown').describe('<p/>')),
})
  .describe('The configuration properties of a flywheel iteration.')
  .configure({ ref: 'FlywheelIterationProperties' })

export type FlywheelIterationProperties = typeof FlywheelIterationPropertiesSchema.infer

export const DescribeFlywheelIterationResponseSchema = type({
  'FlywheelIterationProperties?': type(FlywheelIterationPropertiesSchema).and(
    type('unknown').describe('The configuration properties of a flywheel iteration.'),
  ),
}).configure({ ref: 'DescribeFlywheelIterationResponse' })

export type DescribeFlywheelIterationResponse = typeof DescribeFlywheelIterationResponseSchema.infer

export const DescribeFlywheelIterationRequestSchema = type({
  FlywheelArn: type(ComprehendFlywheelArnSchema).and(type('unknown').describe('<p/>')),
  FlywheelIterationId: type(FlywheelIterationIdSchema).and(type('unknown').describe('<p/>')),
}).configure({ ref: 'DescribeFlywheelIterationRequest' })

export type DescribeFlywheelIterationRequest = typeof DescribeFlywheelIterationRequestSchema.infer

export const KeyPhrasesDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the key phrases detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the key phrases detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned the key phrases detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the key phrases detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the key phrases detection job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the key phrases detection job completed.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the key phrases detection job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the key phrases detection job.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
})
  .describe('Provides information about a key phrases detection job.')
  .configure({ ref: 'KeyPhrasesDetectionJobProperties' })

export type KeyPhrasesDetectionJobProperties = typeof KeyPhrasesDetectionJobPropertiesSchema.infer

export const DescribeKeyPhrasesDetectionJobResponseSchema = type({
  'KeyPhrasesDetectionJobProperties?': type(KeyPhrasesDetectionJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a key phrases detection job. ',
    ),
  ),
}).configure({ ref: 'DescribeKeyPhrasesDetectionJobResponse' })

export type DescribeKeyPhrasesDetectionJobResponse =
  typeof DescribeKeyPhrasesDetectionJobResponseSchema.infer

export const DescribeKeyPhrasesDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend generated for the job. The <code>StartKeyPhrasesDetectionJob</code> operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribeKeyPhrasesDetectionJobRequest' })

export type DescribeKeyPhrasesDetectionJobRequest =
  typeof DescribeKeyPhrasesDetectionJobRequestSchema.infer

export const PiiOutputDataConfigSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      '<p>When you use the <code>PiiOutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. </p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job.',
    ),
  ),
})
  .describe('Provides configuration parameters for the output of PII entity detection jobs.')
  .configure({ ref: 'PiiOutputDataConfig' })

export type PiiOutputDataConfig = typeof PiiOutputDataConfigSchema.infer

export const ListOfPiiEntityTypesSchema = type(PiiEntityTypeSchema)
  .array()
  .configure({ ref: 'ListOfPiiEntityTypes' })

export type ListOfPiiEntityTypes = typeof ListOfPiiEntityTypesSchema.infer

export const PiiEntitiesDetectionMaskModeSchema = type(
  "'MASK' | 'REPLACE_WITH_PII_ENTITY_TYPE'",
).configure({ ref: 'PiiEntitiesDetectionMaskMode' })

export type PiiEntitiesDetectionMaskMode = typeof PiiEntitiesDetectionMaskModeSchema.infer

export const MaskCharacterSchema = type('string')
  .and(/[!@#$%&*]/)
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
  .configure({ ref: 'MaskCharacter' })

export type MaskCharacter = typeof MaskCharacterSchema.infer

export const RedactionConfigSchema = type({
  'PiiEntityTypes?': type(ListOfPiiEntityTypesSchema).and(
    type('unknown').describe(
      'An array of the types of PII entities that Amazon Comprehend detects in the input text for your request.',
    ),
  ),
  'MaskMode?': type(PiiEntitiesDetectionMaskModeSchema).and(
    type('unknown').describe(
      'Specifies whether the PII entity is redacted with the mask character or the entity type.',
    ),
  ),
  'MaskCharacter?': type(MaskCharacterSchema).and(
    type('unknown').describe(
      'A character that replaces each character in the redacted PII entity.',
    ),
  ),
})
  .describe('Provides configuration parameters for PII entity redaction.')
  .configure({ ref: 'RedactionConfig' })

export type RedactionConfig = typeof RedactionConfigSchema.infer

export const PiiEntitiesDetectionModeSchema = type("'ONLY_REDACTION' | 'ONLY_OFFSETS'").configure({
  ref: 'PiiEntitiesDetectionMode',
})

export type PiiEntitiesDetectionMode = typeof PiiEntitiesDetectionModeSchema.infer

export const PiiEntitiesDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the PII entities detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the PII entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned the PII entities detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the PII entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the PII entities detection job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the PII entities detection job completed.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe('The input properties for a PII entities detection job.'),
  ),
  'OutputDataConfig?': type(PiiOutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the PII entities detection job.',
    ),
  ),
  'RedactionConfig?': type(RedactionConfigSchema).and(
    type('unknown').describe(
      '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'Mode?': type(PiiEntitiesDetectionModeSchema).and(
    type('unknown').describe(
      'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
    ),
  ),
})
  .describe('Provides information about a PII entities detection job.')
  .configure({ ref: 'PiiEntitiesDetectionJobProperties' })

export type PiiEntitiesDetectionJobProperties = typeof PiiEntitiesDetectionJobPropertiesSchema.infer

export const DescribePiiEntitiesDetectionJobResponseSchema = type({
  'PiiEntitiesDetectionJobProperties?': PiiEntitiesDetectionJobPropertiesSchema,
}).configure({ ref: 'DescribePiiEntitiesDetectionJobResponse' })

export type DescribePiiEntitiesDetectionJobResponse =
  typeof DescribePiiEntitiesDetectionJobResponseSchema.infer

export const DescribePiiEntitiesDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribePiiEntitiesDetectionJobRequest' })

export type DescribePiiEntitiesDetectionJobRequest =
  typeof DescribePiiEntitiesDetectionJobRequestSchema.infer

export const DescribeResourcePolicyResponseSchema = type({
  'ResourcePolicy?': type(PolicySchema).and(
    type('unknown').describe('The JSON body of the resource-based policy.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the policy was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the policy was last modified.'),
  ),
  'PolicyRevisionId?': type(PolicyRevisionIdSchema).and(
    type('unknown').describe(
      'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
    ),
  ),
}).configure({ ref: 'DescribeResourcePolicyResponse' })

export type DescribeResourcePolicyResponse = typeof DescribeResourcePolicyResponseSchema.infer

export const DescribeResourcePolicyRequestSchema = type({
  ResourceArn: type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom model version that has the resource policy.',
    ),
  ),
}).configure({ ref: 'DescribeResourcePolicyRequest' })

export type DescribeResourcePolicyRequest = typeof DescribeResourcePolicyRequestSchema.infer

export const SentimentDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the sentiment detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned to the sentiment detection job'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the sentiment detection job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the sentiment detection job ended.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the sentiment detection job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the sentiment detection job.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
})
  .describe('Provides information about a sentiment detection job.')
  .configure({ ref: 'SentimentDetectionJobProperties' })

export type SentimentDetectionJobProperties = typeof SentimentDetectionJobPropertiesSchema.infer

export const DescribeSentimentDetectionJobResponseSchema = type({
  'SentimentDetectionJobProperties?': type(SentimentDetectionJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a sentiment detection job.',
    ),
  ),
}).configure({ ref: 'DescribeSentimentDetectionJobResponse' })

export type DescribeSentimentDetectionJobResponse =
  typeof DescribeSentimentDetectionJobResponseSchema.infer

export const DescribeSentimentDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribeSentimentDetectionJobRequest' })

export type DescribeSentimentDetectionJobRequest =
  typeof DescribeSentimentDetectionJobRequestSchema.infer

export const TargetedSentimentDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the targeted sentiment detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned to the targeted sentiment detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the targeted sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the targeted sentiment detection job was submitted for processing.',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the targeted sentiment detection job ended.'),
  ),
  'InputDataConfig?': InputDataConfigSchema,
  'OutputDataConfig?': OutputDataConfigSchema,
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt the data on the storage volume attached to the ML compute instance(s) that process the targeted sentiment detection job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': VpcConfigSchema,
})
  .describe('Provides information about a targeted sentiment detection job.')
  .configure({ ref: 'TargetedSentimentDetectionJobProperties' })

export type TargetedSentimentDetectionJobProperties =
  typeof TargetedSentimentDetectionJobPropertiesSchema.infer

export const DescribeTargetedSentimentDetectionJobResponseSchema = type({
  'TargetedSentimentDetectionJobProperties?': type(
    TargetedSentimentDetectionJobPropertiesSchema,
  ).and(
    type('unknown').describe(
      'An object that contains the properties associated with a targeted sentiment detection job.',
    ),
  ),
}).configure({ ref: 'DescribeTargetedSentimentDetectionJobResponse' })

export type DescribeTargetedSentimentDetectionJobResponse =
  typeof DescribeTargetedSentimentDetectionJobResponseSchema.infer

export const DescribeTargetedSentimentDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend generated for the job. The <code>StartTargetedSentimentDetectionJob</code> operation returns this identifier in its response.',
    ),
  ),
}).configure({ ref: 'DescribeTargetedSentimentDetectionJobRequest' })

export type DescribeTargetedSentimentDetectionJobRequest =
  typeof DescribeTargetedSentimentDetectionJobRequestSchema.infer

export const TopicsDetectionJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the topic detection job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:topics-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name of the topic detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the topic detection job. If the status is <code>Failed</code>, the reason for the failure is shown in the <code>Message</code> field.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description for the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the topic detection job was submitted for processing.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the topic detection job was completed.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration supplied when you created the topic detection job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration supplied when you created the topic detection job.',
    ),
  ),
  'NumberOfTopics?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of topics to detect supplied when you created the topic detection job. The default is 10. ',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your job data. ',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
})
  .describe('Provides information about a topic detection job.')
  .configure({ ref: 'TopicsDetectionJobProperties' })

export type TopicsDetectionJobProperties = typeof TopicsDetectionJobPropertiesSchema.infer

export const DescribeTopicsDetectionJobResponseSchema = type({
  'TopicsDetectionJobProperties?': type(TopicsDetectionJobPropertiesSchema).and(
    type('unknown').describe('The list of properties for the requested job.'),
  ),
}).configure({ ref: 'DescribeTopicsDetectionJobResponse' })

export type DescribeTopicsDetectionJobResponse =
  typeof DescribeTopicsDetectionJobResponseSchema.infer

export const DescribeTopicsDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned by the user to the detection job.'),
  ),
}).configure({ ref: 'DescribeTopicsDetectionJobRequest' })

export type DescribeTopicsDetectionJobRequest = typeof DescribeTopicsDetectionJobRequestSchema.infer

export const DetectDominantLanguageResponseSchema = type({
  'Languages?': type(ListOfDominantLanguagesSchema).and(
    type('unknown').describe(
      '<p>Array of languages that Amazon Comprehend detected in the input text. The array is sorted in descending order of the score (the dominant language is always the first element in the array).</p> <p>For each language, the response returns the RFC 5646 language code and the level of confidence that Amazon Comprehend has in the accuracy of its inference. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.</p>',
    ),
  ),
}).configure({ ref: 'DetectDominantLanguageResponse' })

export type DetectDominantLanguageResponse = typeof DetectDominantLanguageResponseSchema.infer

export const DetectDominantLanguageRequestSchema = type({
  Text: type(CustomerInputStringSchema).and(
    type('unknown').describe(
      'A UTF-8 text string. The string must contain at least 20 characters. The maximum string size is 100 KB.',
    ),
  ),
}).configure({ ref: 'DetectDominantLanguageRequest' })

export type DetectDominantLanguageRequest = typeof DetectDominantLanguageRequestSchema.infer

export const BlockTypeSchema = type("'LINE' | 'WORD'").configure({ ref: 'BlockType' })

export type BlockType = typeof BlockTypeSchema.infer

export const BoundingBoxSchema = type({
  'Height?': type(FloatSchema).and(
    type('unknown').describe(
      'The height of the bounding box as a ratio of the overall document page height.',
    ),
  ),
  'Left?': type(FloatSchema).and(
    type('unknown').describe(
      'The left coordinate of the bounding box as a ratio of overall document page width.',
    ),
  ),
  'Top?': type(FloatSchema).and(
    type('unknown').describe(
      'The top coordinate of the bounding box as a ratio of overall document page height.',
    ),
  ),
  'Width?': type(FloatSchema).and(
    type('unknown').describe(
      'The width of the bounding box as a ratio of the overall document page width.',
    ),
  ),
})
  .describe(
    '<p>The bounding box around the detected page or around an element on a document page. The left (x-coordinate) and top (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_BoundingBox.html">BoundingBox</a> in the Amazon Textract API reference.</p>',
  )
  .configure({ ref: 'BoundingBox' })

export type BoundingBox = typeof BoundingBoxSchema.infer

export const PointSchema = type({
  'X?': type(FloatSchema).and(
    type('unknown').describe('The value of the X coordinate for a point on a polygon'),
  ),
  'Y?': type(FloatSchema).and(
    type('unknown').describe('The value of the Y coordinate for a point on a polygon'),
  ),
})
  .describe(
    '<p>The X and Y coordinates of a point on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Point.html">Point</a> in the Amazon Textract API reference.</p>',
  )
  .configure({ ref: 'Point' })

export type Point = typeof PointSchema.infer

export const PolygonSchema = type(PointSchema).array().configure({ ref: 'Polygon' })

export type Polygon = typeof PolygonSchema.infer

export const GeometrySchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      'An axis-aligned coarse representation of the location of the recognized item on the document page.',
    ),
  ),
  'Polygon?': type(PolygonSchema).and(
    type('unknown').describe(
      'Within the bounding box, a fine-grained polygon around the recognized item.',
    ),
  ),
})
  .describe(
    '<p>Information about the location of items on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Geometry.html">Geometry</a> in the Amazon Textract API reference.</p>',
  )
  .configure({ ref: 'Geometry' })

export type Geometry = typeof GeometrySchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'StringList' })

export type StringList = typeof StringListSchema.infer

export const RelationshipTypeSchema = type("'CHILD'").configure({ ref: 'RelationshipType' })

export type RelationshipType = typeof RelationshipTypeSchema.infer

export const RelationshipsListItemSchema = type({
  'Ids?': type(StringListSchema).and(type('unknown').describe('Identifers of the child blocks.')),
  'Type?': type(RelationshipTypeSchema).and(
    type('unknown').describe('Only supported relationship is a child relationship.'),
  ),
})
  .describe('List of child blocks for the current block.')
  .configure({ ref: 'RelationshipsListItem' })

export type RelationshipsListItem = typeof RelationshipsListItemSchema.infer

export const ListOfRelationshipsSchema = type(RelationshipsListItemSchema)
  .array()
  .configure({ ref: 'ListOfRelationships' })

export type ListOfRelationships = typeof ListOfRelationshipsSchema.infer

export const BlockSchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('Unique identifier for the block.')),
  'BlockType?': type(BlockTypeSchema).and(
    type('unknown').describe(
      "<p>The block represents a line of text or one word of text.</p> <ul> <li> <p>WORD - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p>LINE - A string of tab-delimited, contiguous words that are detected on a document page</p> </li> </ul>",
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe('The word or line of text extracted from the block.'),
  ),
  'Page?': type(IntegerSchema).and(
    type('unknown').describe('Page number where the block appears.'),
  ),
  'Geometry?': type(GeometrySchema).and(
    type('unknown').describe('Co-ordinates of the rectangle or polygon that contains the text.'),
  ),
  'Relationships?': type(ListOfRelationshipsSchema).and(
    type('unknown').describe(
      "A list of child blocks of the current block. For example, a LINE object has child blocks for each WORD block that's part of the line of text. ",
    ),
  ),
})
  .describe(
    '<p>Information about each word or line of text in the input document.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Block.html">Block</a> in the Amazon Textract API reference.</p>',
  )
  .configure({ ref: 'Block' })

export type Block = typeof BlockSchema.infer

export const ListOfBlocksSchema = type(BlockSchema).array().configure({ ref: 'ListOfBlocks' })

export type ListOfBlocks = typeof ListOfBlocksSchema.infer

export const DetectEntitiesResponseSchema = type({
  'Entities?': type(ListOfEntitiesSchema).and(
    type('unknown').describe(
      '<p>A collection of entities identified in the input text. For each entity, the response provides the entity text, entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection. </p> <p>If your request uses a custom entity recognition model, Amazon Comprehend detects the entities that the model is trained to recognize. Otherwise, it detects the default entity types. For a list of default entity types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide. </p>',
    ),
  ),
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe(
      'Information about the document, discovered during text extraction. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
    ),
  ),
  'DocumentType?': type(ListOfDocumentTypeSchema).and(
    type('unknown').describe(
      'The document type for each page in the input document. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
    ),
  ),
  'Blocks?': type(ListOfBlocksSchema).and(
    type('unknown').describe(
      '<p>Information about each block of text in the input document. Blocks are nested. A page block contains a block for each line of text, which contains a block for each word. </p> <p>The <code>Block</code> content for a Word input document does not include a <code>Geometry</code> field.</p> <p>The <code>Block</code> field is not present in the response for plain-text inputs.</p>',
    ),
  ),
  'Errors?': type(ListOfErrorsSchema).and(
    type('unknown').describe(
      'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
    ),
  ),
}).configure({ ref: 'DetectEntitiesResponse' })

export type DetectEntitiesResponse = typeof DetectEntitiesResponseSchema.infer

export const EntityRecognizerEndpointArnSchema = type('string')
  .and(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer-endpoint\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EntityRecognizerEndpointArn' })

export type EntityRecognizerEndpointArn = typeof EntityRecognizerEndpointArnSchema.infer

export const DetectEntitiesRequestSchema = type({
  'Text?': type(CustomerInputStringSchema).and(
    type('unknown').describe(
      'A UTF-8 text string. The maximum string size is 100 KB. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      '<p>The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. If your request includes the endpoint for a custom entity recognition model, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you specify here.</p> <p>All input documents must be in the same language.</p>',
    ),
  ),
  'EndpointArn?': type(EntityRecognizerEndpointArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name of an endpoint that is associated with a custom entity recognition model. Provide an endpoint if you want to detect entities by using your own custom model instead of the default model that is used by Amazon Comprehend.</p> <p>If you specify an endpoint, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you provide in your request.</p> <p>For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.</p>',
    ),
  ),
  'Bytes?': type(SemiStructuredDocumentBlobSchema).and(
    type('unknown').describe(
      '<p>This field applies only when you use a custom entity recognition model that was trained with PDF annotations. For other cases, enter your text input in the <code>Text</code> field.</p> <p> Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. Using a plain-text file in the <code>Bytes</code> parameter is equivelent to using the <code>Text</code> parameter (the <code>Entities</code> field in the response is identical).</p> <p>You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to detect entities, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
    ),
  ),
  'DocumentReaderConfig?': type(DocumentReaderConfigSchema).and(
    type('unknown').describe(
      'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
    ),
  ),
}).configure({ ref: 'DetectEntitiesRequest' })

export type DetectEntitiesRequest = typeof DetectEntitiesRequestSchema.infer

export const DetectKeyPhrasesResponseSchema = type({
  'KeyPhrases?': type(ListOfKeyPhrasesSchema).and(
    type('unknown').describe(
      'A collection of key phrases that Amazon Comprehend identified in the input text. For each key phrase, the response provides the text of the key phrase, where the key phrase begins and ends, and the level of confidence that Amazon Comprehend has in the accuracy of the detection. ',
    ),
  ),
}).configure({ ref: 'DetectKeyPhrasesResponse' })

export type DetectKeyPhrasesResponse = typeof DetectKeyPhrasesResponseSchema.infer

export const DetectKeyPhrasesRequestSchema = type({
  Text: type(CustomerInputStringSchema).and(
    type('unknown').describe(
      'A UTF-8 text string. The string must contain less than 100 KB of UTF-8 encoded characters.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
}).configure({ ref: 'DetectKeyPhrasesRequest' })

export type DetectKeyPhrasesRequest = typeof DetectKeyPhrasesRequestSchema.infer

export const PiiEntitySchema = type({
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
    ),
  ),
  'Type?': type(PiiEntityTypeSchema).and(type('unknown').describe("The entity's type.")),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based offset from the beginning of the source text to the first character in the entity.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based offset from the beginning of the source text to the last character in the entity.',
    ),
  ),
})
  .describe('Provides information about a PII entity.')
  .configure({ ref: 'PiiEntity' })

export type PiiEntity = typeof PiiEntitySchema.infer

export const ListOfPiiEntitiesSchema = type(PiiEntitySchema)
  .array()
  .configure({ ref: 'ListOfPiiEntities' })

export type ListOfPiiEntities = typeof ListOfPiiEntitiesSchema.infer

export const DetectPiiEntitiesResponseSchema = type({
  'Entities?': type(ListOfPiiEntitiesSchema).and(
    type('unknown').describe(
      'A collection of PII entities identified in the input text. For each entity, the response provides the entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection.',
    ),
  ),
}).configure({ ref: 'DetectPiiEntitiesResponse' })

export type DetectPiiEntitiesResponse = typeof DetectPiiEntitiesResponseSchema.infer

export const DetectPiiEntitiesRequestSchema = type({
  Text: type(StringSchema).and(
    type('unknown').describe('A UTF-8 text string. The maximum string size is 100 KB.'),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. Currently, English is the only valid language.',
    ),
  ),
}).configure({ ref: 'DetectPiiEntitiesRequest' })

export type DetectPiiEntitiesRequest = typeof DetectPiiEntitiesRequestSchema.infer

export const DetectSentimentResponseSchema = type({
  'Sentiment?': type(SentimentTypeSchema).and(
    type('unknown').describe(
      'The inferred sentiment that Amazon Comprehend has the highest level of confidence in.',
    ),
  ),
  'SentimentScore?': type(SentimentScoreSchema).and(
    type('unknown').describe(
      'An object that lists the sentiments, and their corresponding confidence levels.',
    ),
  ),
}).configure({ ref: 'DetectSentimentResponse' })

export type DetectSentimentResponse = typeof DetectSentimentResponseSchema.infer

export const DetectSentimentRequestSchema = type({
  Text: type(CustomerInputStringSchema).and(
    type('unknown').describe('A UTF-8 text string. The maximum string size is 5 KB.'),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
}).configure({ ref: 'DetectSentimentRequest' })

export type DetectSentimentRequest = typeof DetectSentimentRequestSchema.infer

export const DetectSyntaxResponseSchema = type({
  'SyntaxTokens?': type(ListOfSyntaxTokensSchema).and(
    type('unknown').describe(
      'A collection of syntax tokens describing the text. For each token, the response provides the text, the token type, where the text begins and ends, and the level of confidence that Amazon Comprehend has that the token is correct. For a list of token types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
    ),
  ),
}).configure({ ref: 'DetectSyntaxResponse' })

export type DetectSyntaxResponse = typeof DetectSyntaxResponseSchema.infer

export const DetectSyntaxRequestSchema = type({
  Text: type(CustomerInputStringSchema).and(
    type('unknown').describe('A UTF-8 string. The maximum string size is 5 KB.'),
  ),
  LanguageCode: type(SyntaxLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt").',
    ),
  ),
}).configure({ ref: 'DetectSyntaxRequest' })

export type DetectSyntaxRequest = typeof DetectSyntaxRequestSchema.infer

export const DetectTargetedSentimentResponseSchema = type({
  'Entities?': type(ListOfTargetedSentimentEntitiesSchema).and(
    type('unknown').describe(
      'Targeted sentiment analysis for each of the entities identified in the input text.',
    ),
  ),
}).configure({ ref: 'DetectTargetedSentimentResponse' })

export type DetectTargetedSentimentResponse = typeof DetectTargetedSentimentResponseSchema.infer

export const DetectTargetedSentimentRequestSchema = type({
  Text: type(CustomerInputStringSchema).and(
    type('unknown').describe('A UTF-8 text string. The maximum string length is 5 KB.'),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. Currently, English is the only supported language.',
    ),
  ),
}).configure({ ref: 'DetectTargetedSentimentRequest' })

export type DetectTargetedSentimentRequest = typeof DetectTargetedSentimentRequestSchema.infer

export const ImportModelResponseSchema = type({
  'ModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom model being imported.'),
  ),
}).configure({ ref: 'ImportModelResponse' })

export type ImportModelResponse = typeof ImportModelResponseSchema.infer

export const ImportModelRequestSchema = type({
  SourceModelArn: type(ComprehendModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom model to import.'),
  ),
  'ModelName?': type(ComprehendArnNameSchema).and(
    type('unknown').describe(
      'The name to assign to the custom model that is created in Amazon Comprehend by this import.',
    ),
  ),
  'VersionName?': type(VersionNameSchema).and(
    type('unknown').describe(
      'The version name given to the custom model that is created by this import. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the account/Region.',
    ),
  ),
  'ModelKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to use Amazon Key Management Service (KMS) to encrypt or decrypt the custom model.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the custom model that is created by this import. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'ImportModelRequest' })

export type ImportModelRequest = typeof ImportModelRequestSchema.infer

export const DatasetPropertiesListSchema = type(DatasetPropertiesSchema)
  .array()
  .configure({ ref: 'DatasetPropertiesList' })

export type DatasetPropertiesList = typeof DatasetPropertiesListSchema.infer

export const ListDatasetsResponseSchema = type({
  'DatasetPropertiesList?': type(DatasetPropertiesListSchema).and(
    type('unknown').describe('The dataset properties list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListDatasetsResponse' })

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const DatasetFilterSchema = type({
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe('Filter the datasets based on the dataset status.'),
  ),
  'DatasetType?': type(DatasetTypeSchema).and(
    type('unknown').describe('Filter the datasets based on the dataset type.'),
  ),
  'CreationTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filter the datasets to include datasets created after the specified time.',
    ),
  ),
  'CreationTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filter the datasets to include datasets created before the specified time.',
    ),
  ),
})
  .describe('Filter the datasets based on creation time or dataset status.')
  .configure({ ref: 'DatasetFilter' })

export type DatasetFilter = typeof DatasetFilterSchema.infer

export const MaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 500',
).configure({ ref: 'MaxResultsInteger' })

export type MaxResultsInteger = typeof MaxResultsIntegerSchema.infer

export const ListDatasetsRequestSchema = type({
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel.'),
  ),
  'Filter?': type(DatasetFilterSchema).and(
    type('unknown').describe('Filters the datasets to be returned in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'Maximum number of results to return in a response. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListDatasetsRequest' })

export type ListDatasetsRequest = typeof ListDatasetsRequestSchema.infer

export const InvalidFilterExceptionSchema = type('unknown').configure({
  ref: 'InvalidFilterException',
})

export type InvalidFilterException = typeof InvalidFilterExceptionSchema.infer

export const DocumentClassificationJobPropertiesListSchema = type(
  DocumentClassificationJobPropertiesSchema,
)
  .array()
  .configure({ ref: 'DocumentClassificationJobPropertiesList' })

export type DocumentClassificationJobPropertiesList =
  typeof DocumentClassificationJobPropertiesListSchema.infer

export const ListDocumentClassificationJobsResponseSchema = type({
  'DocumentClassificationJobPropertiesList?': type(
    DocumentClassificationJobPropertiesListSchema,
  ).and(type('unknown').describe('A list containing the properties of each job returned.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListDocumentClassificationJobsResponse' })

export type ListDocumentClassificationJobsResponse =
  typeof ListDocumentClassificationJobsResponseSchema.infer

export const DocumentClassificationJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of document classification jobs. For more information, see the operation. You can provide only one filter parameter in each request.',
  )
  .configure({ ref: 'DocumentClassificationJobFilter' })

export type DocumentClassificationJobFilter = typeof DocumentClassificationJobFilterSchema.infer

export const ListDocumentClassificationJobsRequestSchema = type({
  'Filter?': type(DocumentClassificationJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListDocumentClassificationJobsRequest' })

export type ListDocumentClassificationJobsRequest =
  typeof ListDocumentClassificationJobsRequestSchema.infer

export const DocumentClassifierSummarySchema = type({
  'DocumentClassifierName?': type(ComprehendArnNameSchema).and(
    type('unknown').describe('The name that you assigned the document classifier.'),
  ),
  'NumberOfVersions?': type(IntegerSchema).and(
    type('unknown').describe('The number of versions you created.'),
  ),
  'LatestVersionCreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the latest document classifier version was submitted for processing.',
    ),
  ),
  'LatestVersionName?': type(VersionNameSchema).and(
    type('unknown').describe(
      'The version name you assigned to the latest document classifier version.',
    ),
  ),
  'LatestVersionStatus?': type(ModelStatusSchema).and(
    type('unknown').describe('Provides the status of the latest document classifier version.'),
  ),
})
  .describe('Describes information about a document classifier and its versions.')
  .configure({ ref: 'DocumentClassifierSummary' })

export type DocumentClassifierSummary = typeof DocumentClassifierSummarySchema.infer

export const DocumentClassifierSummariesListSchema = type(DocumentClassifierSummarySchema)
  .array()
  .configure({ ref: 'DocumentClassifierSummariesList' })

export type DocumentClassifierSummariesList = typeof DocumentClassifierSummariesListSchema.infer

export const ListDocumentClassifierSummariesResponseSchema = type({
  'DocumentClassifierSummariesList?': type(DocumentClassifierSummariesListSchema).and(
    type('unknown').describe('The list of summaries of document classifiers.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListDocumentClassifierSummariesResponse' })

export type ListDocumentClassifierSummariesResponse =
  typeof ListDocumentClassifierSummariesResponseSchema.infer

export const ListDocumentClassifierSummariesRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return on each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListDocumentClassifierSummariesRequest' })

export type ListDocumentClassifierSummariesRequest =
  typeof ListDocumentClassifierSummariesRequestSchema.infer

export const DocumentClassifierPropertiesListSchema = type(DocumentClassifierPropertiesSchema)
  .array()
  .configure({ ref: 'DocumentClassifierPropertiesList' })

export type DocumentClassifierPropertiesList = typeof DocumentClassifierPropertiesListSchema.infer

export const ListDocumentClassifiersResponseSchema = type({
  'DocumentClassifierPropertiesList?': type(DocumentClassifierPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListDocumentClassifiersResponse' })

export type ListDocumentClassifiersResponse = typeof ListDocumentClassifiersResponseSchema.infer

export const DocumentClassifierFilterSchema = type({
  'Status?': type(ModelStatusSchema).and(
    type('unknown').describe('Filters the list of classifiers based on status.'),
  ),
  'DocumentClassifierName?': type(ComprehendArnNameSchema).and(
    type('unknown').describe('The name that you assigned to the document classifier'),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted before the specified time. Classifiers are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted after the specified time. Classifiers are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of document classifiers. You can only specify one filtering parameter in a request. For more information, see the <code>ListDocumentClassifiers</code> operation.',
  )
  .configure({ ref: 'DocumentClassifierFilter' })

export type DocumentClassifierFilter = typeof DocumentClassifierFilterSchema.infer

export const ListDocumentClassifiersRequestSchema = type({
  'Filter?': type(DocumentClassifierFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListDocumentClassifiersRequest' })

export type ListDocumentClassifiersRequest = typeof ListDocumentClassifiersRequestSchema.infer

export const DominantLanguageDetectionJobPropertiesListSchema = type(
  DominantLanguageDetectionJobPropertiesSchema,
)
  .array()
  .configure({ ref: 'DominantLanguageDetectionJobPropertiesList' })

export type DominantLanguageDetectionJobPropertiesList =
  typeof DominantLanguageDetectionJobPropertiesListSchema.infer

export const ListDominantLanguageDetectionJobsResponseSchema = type({
  'DominantLanguageDetectionJobPropertiesList?': type(
    DominantLanguageDetectionJobPropertiesListSchema,
  ).and(type('unknown').describe('A list containing the properties of each job that is returned.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListDominantLanguageDetectionJobsResponse' })

export type ListDominantLanguageDetectionJobsResponse =
  typeof ListDominantLanguageDetectionJobsResponseSchema.infer

export const DominantLanguageDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  )
  .configure({ ref: 'DominantLanguageDetectionJobFilter' })

export type DominantLanguageDetectionJobFilter =
  typeof DominantLanguageDetectionJobFilterSchema.infer

export const ListDominantLanguageDetectionJobsRequestSchema = type({
  'Filter?': type(DominantLanguageDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListDominantLanguageDetectionJobsRequest' })

export type ListDominantLanguageDetectionJobsRequest =
  typeof ListDominantLanguageDetectionJobsRequestSchema.infer

export const EndpointPropertiesListSchema = type(EndpointPropertiesSchema)
  .array()
  .configure({ ref: 'EndpointPropertiesList' })

export type EndpointPropertiesList = typeof EndpointPropertiesListSchema.infer

export const ListEndpointsResponseSchema = type({
  'EndpointPropertiesList?': type(EndpointPropertiesListSchema).and(
    type('unknown').describe(
      'Displays a list of endpoint properties being retrieved by the service in response to the request.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListEndpointsResponse' })

export type ListEndpointsResponse = typeof ListEndpointsResponseSchema.infer

export const EndpointFilterSchema = type({
  'ModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
    ),
  ),
  'Status?': type(EndpointStatusSchema).and(
    type('unknown').describe(
      'Specifies the status of the endpoint being returned. Possible values are: Creating, Ready, Updating, Deleting, Failed.',
    ),
  ),
  'CreationTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies a date before which the returned endpoint or endpoints were created.',
    ),
  ),
  'CreationTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies a date after which the returned endpoint or endpoints were created.',
    ),
  ),
})
  .describe(
    'The filter used to determine which endpoints are returned. You can filter jobs on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
  )
  .configure({ ref: 'EndpointFilter' })

export type EndpointFilter = typeof EndpointFilterSchema.infer

export const ListEndpointsRequestSchema = type({
  'Filter?': type(EndpointFilterSchema).and(
    type('unknown').describe(
      'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListEndpointsRequest' })

export type ListEndpointsRequest = typeof ListEndpointsRequestSchema.infer

export const EntitiesDetectionJobPropertiesListSchema = type(EntitiesDetectionJobPropertiesSchema)
  .array()
  .configure({ ref: 'EntitiesDetectionJobPropertiesList' })

export type EntitiesDetectionJobPropertiesList =
  typeof EntitiesDetectionJobPropertiesListSchema.infer

export const ListEntitiesDetectionJobsResponseSchema = type({
  'EntitiesDetectionJobPropertiesList?': type(EntitiesDetectionJobPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job that is returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListEntitiesDetectionJobsResponse' })

export type ListEntitiesDetectionJobsResponse = typeof ListEntitiesDetectionJobsResponseSchema.infer

export const EntitiesDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  )
  .configure({ ref: 'EntitiesDetectionJobFilter' })

export type EntitiesDetectionJobFilter = typeof EntitiesDetectionJobFilterSchema.infer

export const ListEntitiesDetectionJobsRequestSchema = type({
  'Filter?': type(EntitiesDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListEntitiesDetectionJobsRequest' })

export type ListEntitiesDetectionJobsRequest = typeof ListEntitiesDetectionJobsRequestSchema.infer

export const EntityRecognizerSummarySchema = type({
  'RecognizerName?': type(ComprehendArnNameSchema).and(
    type('unknown').describe(' The name that you assigned the entity recognizer.'),
  ),
  'NumberOfVersions?': type(IntegerSchema).and(
    type('unknown').describe(' The number of versions you created.'),
  ),
  'LatestVersionCreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time that the latest entity recognizer version was submitted for processing.',
    ),
  ),
  'LatestVersionName?': type(VersionNameSchema).and(
    type('unknown').describe(
      ' The version name you assigned to the latest entity recognizer version.',
    ),
  ),
  'LatestVersionStatus?': type(ModelStatusSchema).and(
    type('unknown').describe(' Provides the status of the latest entity recognizer version.'),
  ),
})
  .describe(' Describes the information about an entity recognizer and its versions.')
  .configure({ ref: 'EntityRecognizerSummary' })

export type EntityRecognizerSummary = typeof EntityRecognizerSummarySchema.infer

export const EntityRecognizerSummariesListSchema = type(EntityRecognizerSummarySchema)
  .array()
  .configure({ ref: 'EntityRecognizerSummariesList' })

export type EntityRecognizerSummariesList = typeof EntityRecognizerSummariesListSchema.infer

export const ListEntityRecognizerSummariesResponseSchema = type({
  'EntityRecognizerSummariesList?': type(EntityRecognizerSummariesListSchema).and(
    type('unknown').describe('The list entity recognizer summaries.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListEntityRecognizerSummariesResponse' })

export type ListEntityRecognizerSummariesResponse =
  typeof ListEntityRecognizerSummariesResponseSchema.infer

export const ListEntityRecognizerSummariesRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return on each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListEntityRecognizerSummariesRequest' })

export type ListEntityRecognizerSummariesRequest =
  typeof ListEntityRecognizerSummariesRequestSchema.infer

export const EntityRecognizerPropertiesListSchema = type(EntityRecognizerPropertiesSchema)
  .array()
  .configure({ ref: 'EntityRecognizerPropertiesList' })

export type EntityRecognizerPropertiesList = typeof EntityRecognizerPropertiesListSchema.infer

export const ListEntityRecognizersResponseSchema = type({
  'EntityRecognizerPropertiesList?': type(EntityRecognizerPropertiesListSchema).and(
    type('unknown').describe('The list of properties of an entity recognizer.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListEntityRecognizersResponse' })

export type ListEntityRecognizersResponse = typeof ListEntityRecognizersResponseSchema.infer

export const EntityRecognizerFilterSchema = type({
  'Status?': type(ModelStatusSchema).and(
    type('unknown').describe('The status of an entity recognizer.'),
  ),
  'RecognizerName?': type(ComprehendArnNameSchema).and(
    type('unknown').describe('The name that you assigned the entity recognizer.'),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of entity recognizers. You can only specify one filtering parameter in a request. For more information, see the <code>ListEntityRecognizers</code> operation./&gt;',
  )
  .configure({ ref: 'EntityRecognizerFilter' })

export type EntityRecognizerFilter = typeof EntityRecognizerFilterSchema.infer

export const ListEntityRecognizersRequestSchema = type({
  'Filter?': type(EntityRecognizerFilterSchema).and(
    type('unknown').describe(
      'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      ' The maximum number of results to return on each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListEntityRecognizersRequest' })

export type ListEntityRecognizersRequest = typeof ListEntityRecognizersRequestSchema.infer

export const EventsDetectionJobPropertiesListSchema = type(EventsDetectionJobPropertiesSchema)
  .array()
  .configure({ ref: 'EventsDetectionJobPropertiesList' })

export type EventsDetectionJobPropertiesList = typeof EventsDetectionJobPropertiesListSchema.infer

export const ListEventsDetectionJobsResponseSchema = type({
  'EventsDetectionJobPropertiesList?': type(EventsDetectionJobPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job that is returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListEventsDetectionJobsResponse' })

export type ListEventsDetectionJobsResponse = typeof ListEventsDetectionJobsResponseSchema.infer

export const EventsDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('Filters on the name of the events detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe('Provides information for filtering a list of event detection jobs.')
  .configure({ ref: 'EventsDetectionJobFilter' })

export type EventsDetectionJobFilter = typeof EventsDetectionJobFilterSchema.infer

export const ListEventsDetectionJobsRequestSchema = type({
  'Filter?': type(EventsDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in each page.'),
  ),
}).configure({ ref: 'ListEventsDetectionJobsRequest' })

export type ListEventsDetectionJobsRequest = typeof ListEventsDetectionJobsRequestSchema.infer

export const FlywheelIterationPropertiesListSchema = type(FlywheelIterationPropertiesSchema)
  .array()
  .configure({ ref: 'FlywheelIterationPropertiesList' })

export type FlywheelIterationPropertiesList = typeof FlywheelIterationPropertiesListSchema.infer

export const ListFlywheelIterationHistoryResponseSchema = type({
  'FlywheelIterationPropertiesList?': type(FlywheelIterationPropertiesListSchema).and(
    type('unknown').describe('List of flywheel iteration properties'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Next token')),
}).configure({ ref: 'ListFlywheelIterationHistoryResponse' })

export type ListFlywheelIterationHistoryResponse =
  typeof ListFlywheelIterationHistoryResponseSchema.infer

export const FlywheelIterationFilterSchema = type({
  'CreationTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filter the flywheel iterations to include iterations created after the specified time.',
    ),
  ),
  'CreationTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filter the flywheel iterations to include iterations created before the specified time.',
    ),
  ),
})
  .describe('Filter the flywheel iterations based on creation time.')
  .configure({ ref: 'FlywheelIterationFilter' })

export type FlywheelIterationFilter = typeof FlywheelIterationFilterSchema.infer

export const ListFlywheelIterationHistoryRequestSchema = type({
  FlywheelArn: type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The ARN of the flywheel.'),
  ),
  'Filter?': type(FlywheelIterationFilterSchema).and(
    type('unknown').describe('Filter the flywheel iteration history based on creation time.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Next token')),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe('Maximum number of iteration history results to return'),
  ),
}).configure({ ref: 'ListFlywheelIterationHistoryRequest' })

export type ListFlywheelIterationHistoryRequest =
  typeof ListFlywheelIterationHistoryRequestSchema.infer

export const FlywheelSummarySchema = type({
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel'),
  ),
  'ActiveModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe('ARN of the active model version for the flywheel.'),
  ),
  'DataLakeS3Uri?': type(S3UriSchema).and(
    type('unknown').describe('Amazon S3 URI of the data lake location. '),
  ),
  'Status?': type(FlywheelStatusSchema).and(
    type('unknown').describe('The status of the flywheel.'),
  ),
  'ModelType?': type(ModelTypeSchema).and(
    type('unknown').describe("Model type of the flywheel's model."),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of the flywheel.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('Creation time of the flywheel.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('Last modified time for the flywheel.'),
  ),
  'LatestFlywheelIteration?': type(FlywheelIterationIdSchema).and(
    type('unknown').describe('The most recent flywheel iteration.'),
  ),
})
  .describe('Flywheel summary information.')
  .configure({ ref: 'FlywheelSummary' })

export type FlywheelSummary = typeof FlywheelSummarySchema.infer

export const FlywheelSummaryListSchema = type(FlywheelSummarySchema)
  .array()
  .configure({ ref: 'FlywheelSummaryList' })

export type FlywheelSummaryList = typeof FlywheelSummaryListSchema.infer

export const ListFlywheelsResponseSchema = type({
  'FlywheelSummaryList?': type(FlywheelSummaryListSchema).and(
    type('unknown').describe(
      'A list of flywheel properties retrieved by the service in response to the request. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListFlywheelsResponse' })

export type ListFlywheelsResponse = typeof ListFlywheelsResponseSchema.infer

export const FlywheelFilterSchema = type({
  'Status?': type(FlywheelStatusSchema).and(
    type('unknown').describe('Filter the flywheels based on the flywheel status.'),
  ),
  'CreationTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filter the flywheels to include flywheels created after the specified time.',
    ),
  ),
  'CreationTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filter the flywheels to include flywheels created before the specified time.',
    ),
  ),
})
  .describe('Filter the flywheels based on creation time or flywheel status.')
  .configure({ ref: 'FlywheelFilter' })

export type FlywheelFilter = typeof FlywheelFilterSchema.infer

export const ListFlywheelsRequestSchema = type({
  'Filter?': type(FlywheelFilterSchema).and(
    type('unknown').describe(
      'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'Maximum number of results to return in a response. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListFlywheelsRequest' })

export type ListFlywheelsRequest = typeof ListFlywheelsRequestSchema.infer

export const KeyPhrasesDetectionJobPropertiesListSchema = type(
  KeyPhrasesDetectionJobPropertiesSchema,
)
  .array()
  .configure({ ref: 'KeyPhrasesDetectionJobPropertiesList' })

export type KeyPhrasesDetectionJobPropertiesList =
  typeof KeyPhrasesDetectionJobPropertiesListSchema.infer

export const ListKeyPhrasesDetectionJobsResponseSchema = type({
  'KeyPhrasesDetectionJobPropertiesList?': type(KeyPhrasesDetectionJobPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job that is returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListKeyPhrasesDetectionJobsResponse' })

export type ListKeyPhrasesDetectionJobsResponse =
  typeof ListKeyPhrasesDetectionJobsResponseSchema.infer

export const KeyPhrasesDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  )
  .configure({ ref: 'KeyPhrasesDetectionJobFilter' })

export type KeyPhrasesDetectionJobFilter = typeof KeyPhrasesDetectionJobFilterSchema.infer

export const ListKeyPhrasesDetectionJobsRequestSchema = type({
  'Filter?': type(KeyPhrasesDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListKeyPhrasesDetectionJobsRequest' })

export type ListKeyPhrasesDetectionJobsRequest =
  typeof ListKeyPhrasesDetectionJobsRequestSchema.infer

export const PiiEntitiesDetectionJobPropertiesListSchema = type(
  PiiEntitiesDetectionJobPropertiesSchema,
)
  .array()
  .configure({ ref: 'PiiEntitiesDetectionJobPropertiesList' })

export type PiiEntitiesDetectionJobPropertiesList =
  typeof PiiEntitiesDetectionJobPropertiesListSchema.infer

export const ListPiiEntitiesDetectionJobsResponseSchema = type({
  'PiiEntitiesDetectionJobPropertiesList?': type(PiiEntitiesDetectionJobPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job that is returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListPiiEntitiesDetectionJobsResponse' })

export type ListPiiEntitiesDetectionJobsResponse =
  typeof ListPiiEntitiesDetectionJobsResponseSchema.infer

export const PiiEntitiesDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe('Provides information for filtering a list of PII entity detection jobs.')
  .configure({ ref: 'PiiEntitiesDetectionJobFilter' })

export type PiiEntitiesDetectionJobFilter = typeof PiiEntitiesDetectionJobFilterSchema.infer

export const ListPiiEntitiesDetectionJobsRequestSchema = type({
  'Filter?': type(PiiEntitiesDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in each page.'),
  ),
}).configure({ ref: 'ListPiiEntitiesDetectionJobsRequest' })

export type ListPiiEntitiesDetectionJobsRequest =
  typeof ListPiiEntitiesDetectionJobsRequestSchema.infer

export const SentimentDetectionJobPropertiesListSchema = type(SentimentDetectionJobPropertiesSchema)
  .array()
  .configure({ ref: 'SentimentDetectionJobPropertiesList' })

export type SentimentDetectionJobPropertiesList =
  typeof SentimentDetectionJobPropertiesListSchema.infer

export const ListSentimentDetectionJobsResponseSchema = type({
  'SentimentDetectionJobPropertiesList?': type(SentimentDetectionJobPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job that is returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListSentimentDetectionJobsResponse' })

export type ListSentimentDetectionJobsResponse =
  typeof ListSentimentDetectionJobsResponseSchema.infer

export const SentimentDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  )
  .configure({ ref: 'SentimentDetectionJobFilter' })

export type SentimentDetectionJobFilter = typeof SentimentDetectionJobFilterSchema.infer

export const ListSentimentDetectionJobsRequestSchema = type({
  'Filter?': type(SentimentDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListSentimentDetectionJobsRequest' })

export type ListSentimentDetectionJobsRequest = typeof ListSentimentDetectionJobsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'ResourceArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags associated with the Amazon Comprehend resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ComprehendArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying. ',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TargetedSentimentDetectionJobPropertiesListSchema = type(
  TargetedSentimentDetectionJobPropertiesSchema,
)
  .array()
  .configure({ ref: 'TargetedSentimentDetectionJobPropertiesList' })

export type TargetedSentimentDetectionJobPropertiesList =
  typeof TargetedSentimentDetectionJobPropertiesListSchema.infer

export const ListTargetedSentimentDetectionJobsResponseSchema = type({
  'TargetedSentimentDetectionJobPropertiesList?': type(
    TargetedSentimentDetectionJobPropertiesListSchema,
  ).and(type('unknown').describe('A list containing the properties of each job that is returned.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListTargetedSentimentDetectionJobsResponse' })

export type ListTargetedSentimentDetectionJobsResponse =
  typeof ListTargetedSentimentDetectionJobsResponseSchema.infer

export const TargetedSentimentDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
})
  .describe(
    'Provides information for filtering a list of dominant language detection jobs. For more information, see the <code>ListTargetedSentimentDetectionJobs</code> operation.',
  )
  .configure({ ref: 'TargetedSentimentDetectionJobFilter' })

export type TargetedSentimentDetectionJobFilter =
  typeof TargetedSentimentDetectionJobFilterSchema.infer

export const ListTargetedSentimentDetectionJobsRequestSchema = type({
  'Filter?': type(TargetedSentimentDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListTargetedSentimentDetectionJobsRequest' })

export type ListTargetedSentimentDetectionJobsRequest =
  typeof ListTargetedSentimentDetectionJobsRequestSchema.infer

export const TopicsDetectionJobPropertiesListSchema = type(TopicsDetectionJobPropertiesSchema)
  .array()
  .configure({ ref: 'TopicsDetectionJobPropertiesList' })

export type TopicsDetectionJobPropertiesList = typeof TopicsDetectionJobPropertiesListSchema.infer

export const ListTopicsDetectionJobsResponseSchema = type({
  'TopicsDetectionJobPropertiesList?': type(TopicsDetectionJobPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job that is returned.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListTopicsDetectionJobsResponse' })

export type ListTopicsDetectionJobsResponse = typeof ListTopicsDetectionJobsResponseSchema.infer

export const TopicsDetectionJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('<p/>')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of topic detection jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
})
  .describe('Provides information for filtering topic detection jobs. For more information, see .')
  .configure({ ref: 'TopicsDetectionJobFilter' })

export type TopicsDetectionJobFilter = typeof TopicsDetectionJobFilterSchema.infer

export const ListTopicsDetectionJobsRequestSchema = type({
  'Filter?': type(TopicsDetectionJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
}).configure({ ref: 'ListTopicsDetectionJobsRequest' })

export type ListTopicsDetectionJobsRequest = typeof ListTopicsDetectionJobsRequestSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'PolicyRevisionId?': type(PolicyRevisionIdSchema).and(
    type('unknown').describe(
      'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
    ),
  ),
}).configure({ ref: 'PutResourcePolicyResponse' })

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PutResourcePolicyRequestSchema = type({
  ResourceArn: type(ComprehendModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom model to attach the policy to.',
    ),
  ),
  ResourcePolicy: type(PolicySchema).and(
    type('unknown').describe(
      '<p>The JSON resource-based policy to attach to your custom model. Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
    ),
  ),
  'PolicyRevisionId?': type(PolicyRevisionIdSchema).and(
    type('unknown').describe(
      "The revision ID that Amazon Comprehend assigned to the policy that you are updating. If you are creating a new policy that has no prior version, don't use this parameter. Amazon Comprehend creates the revision ID for you.",
    ),
  ),
}).configure({ ref: 'PutResourcePolicyRequest' })

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const StartDocumentClassificationJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeDocumentClassificationJob</code> operation.',
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the job:</p> <ul> <li> <p>SUBMITTED - The job has been received and queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. For details, use the <code>DescribeDocumentClassificationJob</code> operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
    ),
  ),
  'DocumentClassifierArn?': type(DocumentClassifierArnSchema).and(
    type('unknown').describe('The ARN of the custom classification model.'),
  ),
}).configure({ ref: 'StartDocumentClassificationJobResponse' })

export type StartDocumentClassificationJobResponse =
  typeof StartDocumentClassificationJobResponseSchema.infer

export const StartDocumentClassificationJobRequestSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  'DocumentClassifierArn?': type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the document classifier to use to process the job.',
    ),
  ),
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the document classification job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
    ),
  ),
}).configure({ ref: 'StartDocumentClassificationJobRequest' })

export type StartDocumentClassificationJobRequest =
  typeof StartDocumentClassificationJobRequestSchema.infer

export const StartDominantLanguageDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'StartDominantLanguageDetectionJobResponse' })

export type StartDominantLanguageDetectionJobResponse =
  typeof StartDominantLanguageDetectionJobResponseSchema.infer

export const StartDominantLanguageDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('An identifier for the job.')),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the dominant language detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'StartDominantLanguageDetectionJobRequest' })

export type StartDominantLanguageDetectionJobRequest =
  typeof StartDominantLanguageDetectionJobRequestSchema.infer

export const StartEntitiesDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of job, use this identifier with the operation.',
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
    ),
  ),
  'EntityRecognizerArn?': type(EntityRecognizerArnSchema).and(
    type('unknown').describe('The ARN of the custom entity recognition model.'),
  ),
}).configure({ ref: 'StartEntitiesDetectionJobResponse' })

export type StartEntitiesDetectionJobResponse = typeof StartEntitiesDetectionJobResponseSchema.infer

export const StartEntitiesDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  'EntityRecognizerArn?': type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the specific entity recognizer to be used by the <code>StartEntitiesDetectionJob</code>. This ARN is optional and is only used for a custom entity recognition job.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. All documents must be in the same language. You can specify any of the languages supported by Amazon Comprehend. If custom entities recognition is used, this parameter is ignored and the language used for training the model is used instead.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
    ),
  ),
}).configure({ ref: 'StartEntitiesDetectionJobRequest' })

export type StartEntitiesDetectionJobRequest = typeof StartEntitiesDetectionJobRequestSchema.infer

export const StartEventsDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The status of the events detection job.'),
  ),
}).configure({ ref: 'StartEventsDetectionJobResponse' })

export type StartEventsDetectionJobResponse = typeof StartEventsDetectionJobResponseSchema.infer

export const StartEventsDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The identifier of the events detection job.'),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  TargetEventTypes: type(TargetEventTypesSchema).and(
    type('unknown').describe('The types of events to detect in the input documents.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the events detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'StartEventsDetectionJobRequest' })

export type StartEventsDetectionJobRequest = typeof StartEventsDetectionJobRequestSchema.infer

export const StartFlywheelIterationResponseSchema = type({
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(type('unknown').describe('<p/>')),
  'FlywheelIterationId?': type(FlywheelIterationIdSchema).and(type('unknown').describe('<p/>')),
}).configure({ ref: 'StartFlywheelIterationResponse' })

export type StartFlywheelIterationResponse = typeof StartFlywheelIterationResponseSchema.infer

export const StartFlywheelIterationRequestSchema = type({
  FlywheelArn: type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The ARN of the flywheel.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
}).configure({ ref: 'StartFlywheelIterationRequest' })

export type StartFlywheelIterationRequest = typeof StartFlywheelIterationRequestSchema.infer

export const StartKeyPhrasesDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the key phrase detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'StartKeyPhrasesDetectionJobResponse' })

export type StartKeyPhrasesDetectionJobResponse =
  typeof StartKeyPhrasesDetectionJobResponseSchema.infer

export const StartKeyPhrasesDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the key phrases detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'StartKeyPhrasesDetectionJobRequest' })

export type StartKeyPhrasesDetectionJobRequest =
  typeof StartKeyPhrasesDetectionJobRequestSchema.infer

export const StartPiiEntitiesDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier generated for the job.'),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the PII entity detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(type('unknown').describe('The status of the job.')),
}).configure({ ref: 'StartPiiEntitiesDetectionJobResponse' })

export type StartPiiEntitiesDetectionJobResponse =
  typeof StartPiiEntitiesDetectionJobResponseSchema.infer

export const StartPiiEntitiesDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('The input properties for a PII entities detection job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'Provides conﬁguration parameters for the output of PII entity detection jobs.',
    ),
  ),
  Mode: type(PiiEntitiesDetectionModeSchema).and(
    type('unknown').describe(
      'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
    ),
  ),
  'RedactionConfig?': type(RedactionConfigSchema).and(
    type('unknown').describe(
      '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
    ),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. Currently, English is the only valid language.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the PII entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'StartPiiEntitiesDetectionJobRequest' })

export type StartPiiEntitiesDetectionJobRequest =
  typeof StartPiiEntitiesDetectionJobRequestSchema.infer

export const StartSentimentDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'StartSentimentDetectionJobResponse' })

export type StartSentimentDetectionJobResponse =
  typeof StartSentimentDetectionJobResponseSchema.infer

export const StartSentimentDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files. '),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'StartSentimentDetectionJobRequest' })

export type StartSentimentDetectionJobRequest = typeof StartSentimentDetectionJobRequestSchema.infer

export const StartTargetedSentimentDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeTargetedSentimentDetectionJob</code> operation.',
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTargetedSentimentDetectionJob</code> operation.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'StartTargetedSentimentDetectionJobResponse' })

export type StartTargetedSentimentDetectionJobResponse =
  typeof StartTargetedSentimentDetectionJobResponseSchema.infer

export const StartTargetedSentimentDetectionJobRequestSchema = type({
  InputDataConfig: InputDataConfigSchema,
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files. '),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions.html#auth-role-permissions">Role-based permissions</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. Currently, English is the only supported language.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': VpcConfigSchema,
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the targeted sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'StartTargetedSentimentDetectionJobRequest' })

export type StartTargetedSentimentDetectionJobRequest =
  typeof StartTargetedSentimentDetectionJobRequestSchema.infer

export const StartTopicsDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeTopicDetectionJob</code> operation.',
    ),
  ),
  'JobArn?': type(ComprehendArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the job: </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTopicDetectionJob</code> operation.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'StartTopicsDetectionJobResponse' })

export type StartTopicsDetectionJobResponse = typeof StartTopicsDetectionJobResponseSchema.infer

export const NumberOfTopicsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'NumberOfTopicsInteger' })

export type NumberOfTopicsInteger = typeof NumberOfTopicsIntegerSchema.infer

export const StartTopicsDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'Specifies where to send the output files. The output is a compressed archive with two files, <code>topic-terms.csv</code> that lists the terms associated with each topic, and <code>doc-topics.csv</code> that lists the documents associated with each topic',
    ),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  'NumberOfTopics?': type(NumberOfTopicsIntegerSchema).and(
    type('unknown').describe('The number of topics to detect.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to associate with the topics detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
    ),
  ),
}).configure({ ref: 'StartTopicsDetectionJobRequest' })

export type StartTopicsDetectionJobRequest = typeof StartTopicsDetectionJobRequestSchema.infer

export const StopDominantLanguageDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the dominant language detection job to stop.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopDominantLanguageDetectionJob</code> operation.',
    ),
  ),
}).configure({ ref: 'StopDominantLanguageDetectionJobResponse' })

export type StopDominantLanguageDetectionJobResponse =
  typeof StopDominantLanguageDetectionJobResponseSchema.infer

export const StopDominantLanguageDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the dominant language detection job to stop.'),
  ),
}).configure({ ref: 'StopDominantLanguageDetectionJobRequest' })

export type StopDominantLanguageDetectionJobRequest =
  typeof StopDominantLanguageDetectionJobRequestSchema.infer

export const StopEntitiesDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the entities detection job to stop.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopEntitiesDetectionJob</code> operation.',
    ),
  ),
}).configure({ ref: 'StopEntitiesDetectionJobResponse' })

export type StopEntitiesDetectionJobResponse = typeof StopEntitiesDetectionJobResponseSchema.infer

export const StopEntitiesDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the entities detection job to stop.'),
  ),
}).configure({ ref: 'StopEntitiesDetectionJobRequest' })

export type StopEntitiesDetectionJobRequest = typeof StopEntitiesDetectionJobRequestSchema.infer

export const StopEventsDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the events detection job to stop.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The status of the events detection job.'),
  ),
}).configure({ ref: 'StopEventsDetectionJobResponse' })

export type StopEventsDetectionJobResponse = typeof StopEventsDetectionJobResponseSchema.infer

export const StopEventsDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the events detection job to stop.'),
  ),
}).configure({ ref: 'StopEventsDetectionJobRequest' })

export type StopEventsDetectionJobRequest = typeof StopEventsDetectionJobRequestSchema.infer

export const StopKeyPhrasesDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the key phrases detection job to stop.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopKeyPhrasesDetectionJob</code> operation.',
    ),
  ),
}).configure({ ref: 'StopKeyPhrasesDetectionJobResponse' })

export type StopKeyPhrasesDetectionJobResponse =
  typeof StopKeyPhrasesDetectionJobResponseSchema.infer

export const StopKeyPhrasesDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the key phrases detection job to stop.'),
  ),
}).configure({ ref: 'StopKeyPhrasesDetectionJobRequest' })

export type StopKeyPhrasesDetectionJobRequest = typeof StopKeyPhrasesDetectionJobRequestSchema.infer

export const StopPiiEntitiesDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the PII entities detection job to stop.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The status of the PII entities detection job.'),
  ),
}).configure({ ref: 'StopPiiEntitiesDetectionJobResponse' })

export type StopPiiEntitiesDetectionJobResponse =
  typeof StopPiiEntitiesDetectionJobResponseSchema.infer

export const StopPiiEntitiesDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the PII entities detection job to stop.'),
  ),
}).configure({ ref: 'StopPiiEntitiesDetectionJobRequest' })

export type StopPiiEntitiesDetectionJobRequest =
  typeof StopPiiEntitiesDetectionJobRequestSchema.infer

export const StopSentimentDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the sentiment detection job to stop.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
    ),
  ),
}).configure({ ref: 'StopSentimentDetectionJobResponse' })

export type StopSentimentDetectionJobResponse = typeof StopSentimentDetectionJobResponseSchema.infer

export const StopSentimentDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the sentiment detection job to stop.'),
  ),
}).configure({ ref: 'StopSentimentDetectionJobRequest' })

export type StopSentimentDetectionJobRequest = typeof StopSentimentDetectionJobRequestSchema.infer

export const StopTargetedSentimentDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the targeted sentiment detection job to stop.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
    ),
  ),
}).configure({ ref: 'StopTargetedSentimentDetectionJobResponse' })

export type StopTargetedSentimentDetectionJobResponse =
  typeof StopTargetedSentimentDetectionJobResponseSchema.infer

export const StopTargetedSentimentDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the targeted sentiment detection job to stop.'),
  ),
}).configure({ ref: 'StopTargetedSentimentDetectionJobRequest' })

export type StopTargetedSentimentDetectionJobRequest =
  typeof StopTargetedSentimentDetectionJobRequestSchema.infer

export const StopTrainingDocumentClassifierResponseSchema = type({}).configure({
  ref: 'StopTrainingDocumentClassifierResponse',
})

export type StopTrainingDocumentClassifierResponse =
  typeof StopTrainingDocumentClassifierResponseSchema.infer

export const StopTrainingDocumentClassifierRequestSchema = type({
  DocumentClassifierArn: type(DocumentClassifierArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the document classifier currently being trained.',
    ),
  ),
}).configure({ ref: 'StopTrainingDocumentClassifierRequest' })

export type StopTrainingDocumentClassifierRequest =
  typeof StopTrainingDocumentClassifierRequestSchema.infer

export const StopTrainingEntityRecognizerResponseSchema = type({}).configure({
  ref: 'StopTrainingEntityRecognizerResponse',
})

export type StopTrainingEntityRecognizerResponse =
  typeof StopTrainingEntityRecognizerResponseSchema.infer

export const StopTrainingEntityRecognizerRequestSchema = type({
  EntityRecognizerArn: type(EntityRecognizerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the entity recognizer currently being trained.',
    ),
  ),
}).configure({ ref: 'StopTrainingEntityRecognizerRequest' })

export type StopTrainingEntityRecognizerRequest =
  typeof StopTrainingEntityRecognizerRequestSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ComprehendArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource to which you want to associate the tags. ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'Tags being associated with a specific Amazon Comprehend resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource. ',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown').configure({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ComprehendArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the given Amazon Comprehend resource from which you want to remove the tags. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'The initial part of a key-value pair that forms a tag being removed from a given resource. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. Keys must be unique and cannot be duplicated for a particular resource. ',
    ),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const TooManyTagKeysExceptionSchema = type('unknown').configure({
  ref: 'TooManyTagKeysException',
})

export type TooManyTagKeysException = typeof TooManyTagKeysExceptionSchema.infer

export const UpdateEndpointResponseSchema = type({
  'DesiredModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the new model.'),
  ),
}).configure({ ref: 'UpdateEndpointResponse' })

export type UpdateEndpointResponse = typeof UpdateEndpointResponseSchema.infer

export const UpdateEndpointRequestSchema = type({
  EndpointArn: type(ComprehendEndpointArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the endpoint being updated.'),
  ),
  'DesiredModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe('The ARN of the new model to use when updating an existing endpoint.'),
  ),
  'DesiredInferenceUnits?': type(InferenceUnitsIntegerSchema).and(
    type('unknown').describe(
      ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
    ),
  ),
  'DesiredDataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'Data access role ARN to use in case the new model is encrypted with a customer CMK.',
    ),
  ),
  'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel'),
  ),
}).configure({ ref: 'UpdateEndpointRequest' })

export type UpdateEndpointRequest = typeof UpdateEndpointRequestSchema.infer

export const UpdateFlywheelResponseSchema = type({
  'FlywheelProperties?': type(FlywheelPropertiesSchema).and(
    type('unknown').describe('The flywheel properties.'),
  ),
}).configure({ ref: 'UpdateFlywheelResponse' })

export type UpdateFlywheelResponse = typeof UpdateFlywheelResponseSchema.infer

export const UpdateDataSecurityConfigSchema = type({
  'ModelKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
    ),
  ),
  'VolumeKmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'ID for the KMS key that Amazon Comprehend uses to encrypt the volume.',
    ),
  ),
  'VpcConfig?': VpcConfigSchema,
})
  .describe('Data security configuration.')
  .configure({ ref: 'UpdateDataSecurityConfig' })

export type UpdateDataSecurityConfig = typeof UpdateDataSecurityConfigSchema.infer

export const UpdateFlywheelRequestSchema = type({
  FlywheelArn: type(ComprehendFlywheelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel to update.'),
  ),
  'ActiveModelArn?': type(ComprehendModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the active model version.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
    ),
  ),
  'DataSecurityConfig?': type(UpdateDataSecurityConfigSchema).and(
    type('unknown').describe('Flywheel data security configuration.'),
  ),
}).configure({ ref: 'UpdateFlywheelRequest' })

export type UpdateFlywheelRequest = typeof UpdateFlywheelRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
