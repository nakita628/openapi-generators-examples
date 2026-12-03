import { t } from 'elysia'

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const StringSchema = t.String({ minLength: 1 })

export const FloatSchema = t.Number({ format: 'float' })

export const DominantLanguageSchema = t.Object(
  {
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the code for the dominant language in the input text and the level of confidence that Amazon Comprehend has in the accuracy of the detection.',
  },
)

export const ListOfDominantLanguagesSchema = t.Array(DominantLanguageSchema)

export const BatchDetectDominantLanguageItemResultSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Languages: t.Optional(t.Intersect([ListOfDominantLanguagesSchema, t.Unknown()])),
  },
  {
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export const ListOfDetectDominantLanguageResultSchema = t.Array(
  BatchDetectDominantLanguageItemResultSchema,
)

export const BatchItemErrorSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an error that occurred while processing a document in a batch. The operation returns on <code>BatchItemError</code> object for each document that contained an error.',
  },
)

export const BatchItemErrorListSchema = t.Array(BatchItemErrorSchema)

export const BatchDetectDominantLanguageResponseSchema = t.Object({
  ResultList: t.Intersect([ListOfDetectDominantLanguageResultSchema, t.Unknown()]),
  ErrorList: t.Intersect([BatchItemErrorListSchema, t.Unknown()]),
})

export const CustomerInputStringSchema = t.String({ minLength: 1 })

export const CustomerInputStringListSchema = t.Array(CustomerInputStringSchema, { minItems: 1 })

export const BatchDetectDominantLanguageRequestSchema = t.Object(
  { TextList: t.Intersect([CustomerInputStringListSchema, t.Unknown()]) },
  { title: 'BatchDetectDominantLanguageRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const TextSizeLimitExceededExceptionSchema = t.Unknown()

export const BatchSizeLimitExceededExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const EntityTypeSchema = t.UnionEnum(
  [
    'PERSON',
    'LOCATION',
    'ORGANIZATION',
    'COMMERCIAL_ITEM',
    'EVENT',
    'DATE',
    'QUANTITY',
    'TITLE',
    'OTHER',
  ],
  { default: undefined },
)

export const ChildBlockSchema = t.Object(
  {
    ChildBlockId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Nested block contained within a block.' },
)

export const ListOfChildBlocksSchema = t.Array(ChildBlockSchema)

export const BlockReferenceSchema = t.Object(
  {
    BlockId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ChildBlocks: t.Optional(t.Intersect([ListOfChildBlocksSchema, t.Unknown()])),
  },
  { description: 'A reference to a block. ' },
)

export const ListOfBlockReferencesSchema = t.Array(BlockReferenceSchema)

export const EntitySchema = t.Object(
  {
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BlockReferences: t.Optional(t.Intersect([ListOfBlockReferencesSchema, t.Unknown()])),
  },
  { description: '<p>Provides information about an entity. </p> <p> </p>' },
)

export const ListOfEntitiesSchema = t.Array(EntitySchema)

export const BatchDetectEntitiesItemResultSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Entities: t.Optional(t.Intersect([ListOfEntitiesSchema, t.Unknown()])),
  },
  {
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export const ListOfDetectEntitiesResultSchema = t.Array(BatchDetectEntitiesItemResultSchema)

export const BatchDetectEntitiesResponseSchema = t.Object({
  ResultList: t.Intersect([ListOfDetectEntitiesResultSchema, t.Unknown()]),
  ErrorList: t.Intersect([BatchItemErrorListSchema, t.Unknown()]),
})

export const LanguageCodeSchema = t.UnionEnum(
  ['en', 'es', 'fr', 'de', 'it', 'pt', 'ar', 'hi', 'ja', 'ko', 'zh', 'zh-TW'],
  { default: undefined },
)

export const BatchDetectEntitiesRequestSchema = t.Object(
  {
    TextList: t.Intersect([CustomerInputStringListSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'BatchDetectEntitiesRequest' },
)

export const UnsupportedLanguageExceptionSchema = t.Unknown()

export const KeyPhraseSchema = t.Object(
  {
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes a key noun phrase.' },
)

export const ListOfKeyPhrasesSchema = t.Array(KeyPhraseSchema)

export const BatchDetectKeyPhrasesItemResultSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KeyPhrases: t.Optional(t.Intersect([ListOfKeyPhrasesSchema, t.Unknown()])),
  },
  {
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export const ListOfDetectKeyPhrasesResultSchema = t.Array(BatchDetectKeyPhrasesItemResultSchema)

export const BatchDetectKeyPhrasesResponseSchema = t.Object({
  ResultList: t.Intersect([ListOfDetectKeyPhrasesResultSchema, t.Unknown()]),
  ErrorList: t.Intersect([BatchItemErrorListSchema, t.Unknown()]),
})

export const BatchDetectKeyPhrasesRequestSchema = t.Object(
  {
    TextList: t.Intersect([CustomerInputStringListSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'BatchDetectKeyPhrasesRequest' },
)

export const SentimentTypeSchema = t.UnionEnum(['POSITIVE', 'NEGATIVE', 'NEUTRAL', 'MIXED'], {
  default: undefined,
})

export const SentimentScoreSchema = t.Object(
  {
    Positive: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Negative: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Neutral: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Mixed: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the level of confidence that Amazon Comprehend has in the accuracy of its detection of sentiments.',
  },
)

export const BatchDetectSentimentItemResultSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Sentiment: t.Optional(t.Intersect([SentimentTypeSchema, t.Unknown()])),
    SentimentScore: t.Optional(t.Intersect([SentimentScoreSchema, t.Unknown()])),
  },
  {
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  },
)

export const ListOfDetectSentimentResultSchema = t.Array(BatchDetectSentimentItemResultSchema)

export const BatchDetectSentimentResponseSchema = t.Object({
  ResultList: t.Intersect([ListOfDetectSentimentResultSchema, t.Unknown()]),
  ErrorList: t.Intersect([BatchItemErrorListSchema, t.Unknown()]),
})

export const BatchDetectSentimentRequestSchema = t.Object(
  {
    TextList: t.Intersect([CustomerInputStringListSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'BatchDetectSentimentRequest' },
)

export const PartOfSpeechTagTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PartOfSpeechTagSchema = t.Object(
  {
    Tag: t.Optional(t.Intersect([PartOfSpeechTagTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'Identifies the part of speech represented by the token and gives the confidence that Amazon Comprehend has that the part of speech was correctly identified. For more information about the parts of speech that Amazon Comprehend can identify, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
  },
)

export const SyntaxTokenSchema = t.Object(
  {
    TokenId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PartOfSpeech: t.Optional(t.Intersect([PartOfSpeechTagSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a work in the input text that was recognized and assigned a part of speech. There is one syntax token record for each word in the source text.',
  },
)

export const ListOfSyntaxTokensSchema = t.Array(SyntaxTokenSchema)

export const BatchDetectSyntaxItemResultSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SyntaxTokens: t.Optional(t.Intersect([ListOfSyntaxTokensSchema, t.Unknown()])),
  },
  {
    description:
      'The result of calling the operation. The operation returns one object that is successfully processed by the operation.',
  },
)

export const ListOfDetectSyntaxResultSchema = t.Array(BatchDetectSyntaxItemResultSchema)

export const BatchDetectSyntaxResponseSchema = t.Object({
  ResultList: t.Intersect([ListOfDetectSyntaxResultSchema, t.Unknown()]),
  ErrorList: t.Intersect([BatchItemErrorListSchema, t.Unknown()]),
})

export const SyntaxLanguageCodeSchema = t.UnionEnum(['en', 'es', 'fr', 'de', 'it', 'pt'], {
  default: undefined,
})

export const BatchDetectSyntaxRequestSchema = t.Object(
  {
    TextList: t.Intersect([CustomerInputStringListSchema, t.Unknown()]),
    LanguageCode: t.Intersect([SyntaxLanguageCodeSchema, t.Unknown()]),
  },
  { title: 'BatchDetectSyntaxRequest' },
)

export const ListOfDescriptiveMentionIndicesSchema = t.Array(IntegerSchema)

export const TargetedSentimentEntityTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MentionSentimentSchema = t.Object(
  {
    Sentiment: t.Optional(t.Intersect([SentimentTypeSchema, t.Unknown()])),
    SentimentScore: t.Optional(SentimentScoreSchema),
  },
  {
    description:
      '<p>Contains the sentiment and sentiment score for one mention of an entity.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  },
)

export const TargetedSentimentMentionSchema = t.Object(
  {
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    GroupScore: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TargetedSentimentEntityTypeSchema, t.Unknown()])),
    MentionSentiment: t.Optional(t.Intersect([MentionSentimentSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about one mention of an entity. The mention information includes the location of the mention in the text and the sentiment of the mention.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  },
)

export const ListOfMentionsSchema = t.Array(TargetedSentimentMentionSchema)

export const TargetedSentimentEntitySchema = t.Object(
  {
    DescriptiveMentionIndex: t.Optional(
      t.Intersect([ListOfDescriptiveMentionIndicesSchema, t.Unknown()]),
    ),
    Mentions: t.Optional(t.Intersect([ListOfMentionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about one of the entities found by targeted sentiment analysis.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  },
)

export const ListOfTargetedSentimentEntitiesSchema = t.Array(TargetedSentimentEntitySchema)

export const BatchDetectTargetedSentimentItemResultSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Entities: t.Optional(t.Intersect([ListOfTargetedSentimentEntitiesSchema, t.Unknown()])),
  },
  { description: 'Analysis results for one of the documents in the batch.' },
)

export const ListOfDetectTargetedSentimentResultSchema = t.Array(
  BatchDetectTargetedSentimentItemResultSchema,
)

export const BatchDetectTargetedSentimentResponseSchema = t.Object({
  ResultList: t.Intersect([ListOfDetectTargetedSentimentResultSchema, t.Unknown()]),
  ErrorList: t.Intersect([BatchItemErrorListSchema, t.Unknown()]),
})

export const BatchDetectTargetedSentimentRequestSchema = t.Object(
  {
    TextList: t.Intersect([CustomerInputStringListSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'BatchDetectTargetedSentimentRequest' },
)

export const DocumentClassSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Page: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Specifies the class that categorizes the document being analyzed' },
)

export const ListOfClassesSchema = t.Array(DocumentClassSchema)

export const DocumentLabelSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Page: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies one of the label or labels that categorize the document being analyzed.',
  },
)

export const ListOfLabelsSchema = t.Array(DocumentLabelSchema)

export const ExtractedCharactersListItemSchema = t.Object(
  {
    Page: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Array of the number of characters extracted from each page.' },
)

export const ListOfExtractedCharactersSchema = t.Array(ExtractedCharactersListItemSchema)

export const DocumentMetadataSchema = t.Object(
  {
    Pages: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ExtractedCharacters: t.Optional(t.Intersect([ListOfExtractedCharactersSchema, t.Unknown()])),
  },
  { description: 'Information about the document, discovered during text extraction.' },
)

export const DocumentTypeSchema = t.UnionEnum(
  [
    'NATIVE_PDF',
    'SCANNED_PDF',
    'MS_WORD',
    'IMAGE',
    'PLAIN_TEXT',
    'TEXTRACT_DETECT_DOCUMENT_TEXT_JSON',
    'TEXTRACT_ANALYZE_DOCUMENT_JSON',
  ],
  { default: undefined },
)

export const DocumentTypeListItemSchema = t.Object(
  {
    Page: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DocumentTypeSchema, t.Unknown()])),
  },
  { description: 'Document type for each page in the document.' },
)

export const ListOfDocumentTypeSchema = t.Array(DocumentTypeListItemSchema)

export const PageBasedErrorCodeSchema = t.UnionEnum(
  [
    'TEXTRACT_BAD_PAGE',
    'TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED',
    'PAGE_CHARACTERS_EXCEEDED',
    'PAGE_SIZE_EXCEEDED',
    'INTERNAL_SERVER_ERROR',
  ],
  { default: undefined },
)

export const ErrorsListItemSchema = t.Object(
  {
    Page: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([PageBasedErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Text extraction encountered one or more page-level errors in the input document.</p> <p>The <code>ErrorCode</code> contains one of the following values:</p> <ul> <li> <p>TEXTRACT_BAD_PAGE - Amazon Textract cannot read the page. For more information about page limits in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-document.html"> Page Quotas in Amazon Textract</a>.</p> </li> <li> <p>TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED - The number of requests exceeded your throughput limit. For more information about throughput quotas in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-quotas-explained.html"> Default quotas in Amazon Textract</a>.</p> </li> <li> <p>PAGE_CHARACTERS_EXCEEDED - Too many text characters on the page (10,000 characters maximum).</p> </li> <li> <p>PAGE_SIZE_EXCEEDED - The maximum page size is 10 MB.</p> </li> <li> <p>INTERNAL_SERVER_ERROR - The request encountered a service issue. Try the API request again.</p> </li> </ul>',
  },
)

export const ListOfErrorsSchema = t.Array(ErrorsListItemSchema)

export const PageBasedWarningCodeSchema = t.UnionEnum(
  [
    'INFERENCING_PLAINTEXT_WITH_NATIVE_TRAINED_MODEL',
    'INFERENCING_NATIVE_DOCUMENT_WITH_PLAINTEXT_TRAINED_MODEL',
  ],
  { default: undefined },
)

export const WarningsListItemSchema = t.Object(
  {
    Page: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    WarnCode: t.Optional(t.Intersect([PageBasedWarningCodeSchema, t.Unknown()])),
    WarnMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The system identified one of the following warnings while processing the input document:</p> <ul> <li> <p>The document to classify is plain text, but the classifier is a native model.</p> </li> <li> <p>The document to classify is semi-structured, but the classifier is a plain-text model.</p> </li> </ul>',
  },
)

export const ListOfWarningsSchema = t.Array(WarningsListItemSchema)

export const ClassifyDocumentResponseSchema = t.Object({
  Classes: t.Optional(t.Intersect([ListOfClassesSchema, t.Unknown()])),
  Labels: t.Optional(t.Intersect([ListOfLabelsSchema, t.Unknown()])),
  DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  DocumentType: t.Optional(t.Intersect([ListOfDocumentTypeSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([ListOfErrorsSchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([ListOfWarningsSchema, t.Unknown()])),
})

export const DocumentClassifierEndpointArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier-endpoint/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export const SemiStructuredDocumentBlobSchema = t.String({ minLength: 1 })

export const DocumentReadActionSchema = t.UnionEnum(
  ['TEXTRACT_DETECT_DOCUMENT_TEXT', 'TEXTRACT_ANALYZE_DOCUMENT'],
  { default: undefined },
)

export const DocumentReadModeSchema = t.UnionEnum(
  ['SERVICE_DEFAULT', 'FORCE_DOCUMENT_READ_ACTION'],
  { default: undefined },
)

export const DocumentReadFeatureTypesSchema = t.UnionEnum(['TABLES', 'FORMS'], {
  description:
    '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns additional information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns additional information about any forms that are detected in the input document. </p> </li> </ul>',
  default: undefined,
})

export const ListOfDocumentReadFeatureTypesSchema = t.Array(DocumentReadFeatureTypesSchema, {
  minItems: 1,
  maxItems: 2,
})

export const DocumentReaderConfigSchema = t.Object(
  {
    DocumentReadAction: t.Intersect([DocumentReadActionSchema, t.Unknown()]),
    DocumentReadMode: t.Optional(t.Intersect([DocumentReadModeSchema, t.Unknown()])),
    FeatureTypes: t.Optional(t.Intersect([ListOfDocumentReadFeatureTypesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides configuration parameters to override the default actions for extracting text from PDF documents and image files. </p> <p> By default, Amazon Comprehend performs the following actions to extract text from files, based on the input file type: </p> <ul> <li> <p> <b>Word files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Digital PDF files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Image files and scanned PDF files</b> - Amazon Comprehend uses the Amazon Textract <code>DetectDocumentText</code> API to extract the text. </p> </li> </ul> <p> <code>DocumentReaderConfig</code> does not apply to plain text files or Word files.</p> <p> For image files and PDF documents, you can override these default actions using the fields listed below. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-set-textract-options.html"> Setting text extraction options</a> in the Comprehend Developer Guide. </p>',
  },
)

export const ClassifyDocumentRequestSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([CustomerInputStringSchema, t.Unknown()])),
    EndpointArn: t.Intersect([DocumentClassifierEndpointArnSchema, t.Unknown()]),
    Bytes: t.Optional(t.Intersect([SemiStructuredDocumentBlobSchema, t.Unknown()])),
    DocumentReaderConfig: t.Optional(t.Intersect([DocumentReaderConfigSchema, t.Unknown()])),
  },
  { title: 'ClassifyDocumentRequest' },
)

export const ResourceUnavailableExceptionSchema = t.Unknown()

export const PiiEntityTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EntityLabelSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([PiiEntityTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies one of the label or labels that categorize the personally identifiable information (PII) entity being analyzed.',
  },
)

export const ListOfEntityLabelsSchema = t.Array(EntityLabelSchema)

export const ContainsPiiEntitiesResponseSchema = t.Object({
  Labels: t.Optional(t.Intersect([ListOfEntityLabelsSchema, t.Unknown()])),
})

export const ContainsPiiEntitiesRequestSchema = t.Object(
  {
    Text: t.Intersect([StringSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'ContainsPiiEntitiesRequest' },
)

export const ComprehendDatasetArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel/[a-zA-Z0-9](-*[a-zA-Z0-9])*/dataset/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export const CreateDatasetResponseSchema = t.Object({
  DatasetArn: t.Optional(t.Intersect([ComprehendDatasetArnSchema, t.Unknown()])),
})

export const ComprehendFlywheelArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export const ComprehendArnNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  maxLength: 63,
})

export const DatasetTypeSchema = t.UnionEnum(['TRAIN', 'TEST'], { default: undefined })

export const DescriptionSchema = t.String({
  pattern: '^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$',
  maxLength: 2048,
})

export const AttributeNamesListItemSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  minLength: 1,
  maxLength: 63,
})

export const AttributeNamesListSchema = t.Array(AttributeNamesListItemSchema)

export const S3UriSchema = t.String({
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export const AugmentedManifestsDocumentTypeFormatSchema = t.UnionEnum(
  ['PLAIN_TEXT_DOCUMENT', 'SEMI_STRUCTURED_DOCUMENT'],
  { default: undefined },
)

export const DatasetAugmentedManifestsListItemSchema = t.Object(
  {
    AttributeNames: t.Intersect([AttributeNamesListSchema, t.Unknown()]),
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    AnnotationDataS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    SourceDocumentsS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    DocumentType: t.Optional(
      t.Intersect([AugmentedManifestsDocumentTypeFormatSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  },
)

export const DatasetAugmentedManifestsListSchema = t.Array(DatasetAugmentedManifestsListItemSchema)

export const DatasetDataFormatSchema = t.UnionEnum(['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'], {
  default: undefined,
})

export const LabelDelimiterSchema = t.String({
  pattern: '^[ ~!@#$%^*\\-_+=|\\\\:;\\t>?/]$',
  minLength: 1,
  maxLength: 1,
})

export const DatasetDocumentClassifierInputDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    LabelDelimiter: t.Optional(t.Intersect([LabelDelimiterSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the dataset input data configuration for a document classifier model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  },
)

export const DatasetEntityRecognizerAnnotationsSchema = t.Object(
  { S3Uri: t.Intersect([S3UriSchema, t.Unknown()]) },
  { description: 'Describes the annotations associated with a entity recognizer.' },
)

export const InputFormatSchema = t.UnionEnum(['ONE_DOC_PER_FILE', 'ONE_DOC_PER_LINE'], {
  default: undefined,
})

export const DatasetEntityRecognizerDocumentsSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    InputFormat: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
  },
  {
    description: 'Describes the documents submitted with a dataset for an entity recognizer model.',
  },
)

export const DatasetEntityRecognizerEntityListSchema = t.Object(
  { S3Uri: t.Intersect([S3UriSchema, t.Unknown()]) },
  {
    description:
      '<p>Describes the dataset entity list for an entity recognizer model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-training-data-cer.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  },
)

export const DatasetEntityRecognizerInputDataConfigSchema = t.Object(
  {
    Annotations: t.Optional(t.Intersect([DatasetEntityRecognizerAnnotationsSchema, t.Unknown()])),
    Documents: t.Intersect([DatasetEntityRecognizerDocumentsSchema, t.Unknown()]),
    EntityList: t.Optional(t.Intersect([DatasetEntityRecognizerEntityListSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the format and location of the input data. You must provide either the <code>Annotations</code> parameter or the <code>EntityList</code> parameter.',
  },
)

export const DatasetInputDataConfigSchema = t.Object(
  {
    AugmentedManifests: t.Optional(t.Intersect([DatasetAugmentedManifestsListSchema, t.Unknown()])),
    DataFormat: t.Optional(t.Intersect([DatasetDataFormatSchema, t.Unknown()])),
    DocumentClassifierInputDataConfig: t.Optional(
      t.Intersect([DatasetDocumentClassifierInputDataConfigSchema, t.Unknown()]),
    ),
    EntityRecognizerInputDataConfig: t.Optional(
      t.Intersect([DatasetEntityRecognizerInputDataConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies the format and location of the input data for the dataset.' },
)

export const ClientRequestTokenStringSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with the key-value pair ‘Department’:’Sales’ might be added to a resource to indicate its use by a particular department. ',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateDatasetRequestSchema = t.Object(
  {
    FlywheelArn: t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()]),
    DatasetName: t.Intersect([ComprehendArnNameSchema, t.Unknown()]),
    DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([DatasetInputDataConfigSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DocumentClassifierArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier/[a-zA-Z0-9](-*[a-zA-Z0-9])*(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?',
  maxLength: 256,
})

export const CreateDocumentClassifierResponseSchema = t.Object({
  DocumentClassifierArn: t.Optional(t.Intersect([DocumentClassifierArnSchema, t.Unknown()])),
})

export const VersionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  maxLength: 63,
})

export const IamRoleArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export const DocumentClassifierDataFormatSchema = t.UnionEnum(
  ['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'],
  { default: undefined },
)

export const SplitSchema = t.UnionEnum(['TRAIN', 'TEST'], { default: undefined })

export const AugmentedManifestsListItemSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    Split: t.Optional(t.Intersect([SplitSchema, t.Unknown()])),
    AttributeNames: t.Intersect([AttributeNamesListSchema, t.Unknown()]),
    AnnotationDataS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    SourceDocumentsS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    DocumentType: t.Optional(
      t.Intersect([AugmentedManifestsDocumentTypeFormatSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  },
)

export const DocumentClassifierAugmentedManifestsListSchema = t.Array(
  AugmentedManifestsListItemSchema,
)

export const DocumentClassifierDocumentTypeFormatSchema = t.UnionEnum(
  ['PLAIN_TEXT_DOCUMENT', 'SEMI_STRUCTURED_DOCUMENT'],
  { default: undefined },
)

export const DocumentClassifierDocumentsSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    TestS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  },
  {
    description:
      'The location of the training documents. This parameter is required in a request to create a native classifier model.',
  },
)

export const DocumentClassifierInputDataConfigSchema = t.Object(
  {
    DataFormat: t.Optional(t.Intersect([DocumentClassifierDataFormatSchema, t.Unknown()])),
    S3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    TestS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    LabelDelimiter: t.Optional(t.Intersect([LabelDelimiterSchema, t.Unknown()])),
    AugmentedManifests: t.Optional(
      t.Intersect([DocumentClassifierAugmentedManifestsListSchema, t.Unknown()]),
    ),
    DocumentType: t.Optional(
      t.Intersect([DocumentClassifierDocumentTypeFormatSchema, t.Unknown()]),
    ),
    Documents: t.Optional(t.Intersect([DocumentClassifierDocumentsSchema, t.Unknown()])),
    DocumentReaderConfig: t.Optional(DocumentReaderConfigSchema),
  },
  {
    description:
      '<p>The input properties for training a document classifier. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  },
)

export const KmsKeyIdSchema = t.String({ pattern: '^\\p{ASCII}+$', maxLength: 2048 })

export const DocumentClassifierOutputDataConfigSchema = t.Object(
  {
    S3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    FlywheelStatsS3Prefix: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  },
  {
    description:
      'Provide the location for output data from a custom classifier job. This field is mandatory if you are training a native classifier model.',
  },
)

export const SecurityGroupIdSchema = t.String({
  pattern: '[-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 32,
})

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { minItems: 1, maxItems: 5 })

export const SubnetIdSchema = t.String({ pattern: '[-0-9a-zA-Z]+', minLength: 1, maxLength: 32 })

export const SubnetsSchema = t.Array(SubnetIdSchema, { minItems: 1, maxItems: 16 })

export const VpcConfigSchema = t.Object(
  {
    SecurityGroupIds: t.Intersect([SecurityGroupIdsSchema, t.Unknown()]),
    Subnets: t.Intersect([SubnetsSchema, t.Unknown()]),
  },
  {
    description:
      ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for the job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
  },
)

export const DocumentClassifierModeSchema = t.UnionEnum(['MULTI_CLASS', 'MULTI_LABEL'], {
  default: undefined,
})

export const PolicySchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 20000,
})

export const CreateDocumentClassifierRequestSchema = t.Object(
  {
    DocumentClassifierName: t.Intersect([ComprehendArnNameSchema, t.Unknown()]),
    VersionName: t.Optional(t.Intersect([VersionNameSchema, t.Unknown()])),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([DocumentClassifierInputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Optional(
      t.Intersect([DocumentClassifierOutputDataConfigSchema, t.Unknown()]),
    ),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([DocumentClassifierModeSchema, t.Unknown()])),
    ModelKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ModelPolicy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
  },
  { title: 'CreateDocumentClassifierRequest' },
)

export const KmsKeyValidationExceptionSchema = t.Unknown()

export const ComprehendEndpointArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier-endpoint|entity-recognizer-endpoint)/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export const ComprehendModelArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)/[a-zA-Z0-9](-*[a-zA-Z0-9])*(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?',
  maxLength: 256,
})

export const CreateEndpointResponseSchema = t.Object({
  EndpointArn: t.Optional(t.Intersect([ComprehendEndpointArnSchema, t.Unknown()])),
  ModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
})

export const ComprehendEndpointNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  maxLength: 40,
})

export const InferenceUnitsIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CreateEndpointRequestSchema = t.Object(
  {
    EndpointName: t.Intersect([ComprehendEndpointNameSchema, t.Unknown()]),
    ModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DesiredInferenceUnits: t.Intersect([InferenceUnitsIntegerSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointRequest' },
)

export const EntityRecognizerArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer/[a-zA-Z0-9](-*[a-zA-Z0-9])*(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?',
  maxLength: 256,
})

export const CreateEntityRecognizerResponseSchema = t.Object({
  EntityRecognizerArn: t.Optional(t.Intersect([EntityRecognizerArnSchema, t.Unknown()])),
})

export const EntityRecognizerDataFormatSchema = t.UnionEnum(
  ['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'],
  { default: undefined },
)

export const EntityTypeNameSchema = t.String({
  pattern: '^(?![^\\n\\r\\t,]*\\\\n|\\\\r|\\\\t)[^\\n\\r\\t,]+$',
  maxLength: 64,
})

export const EntityTypesListItemSchema = t.Object(
  { Type: t.Intersect([EntityTypeNameSchema, t.Unknown()]) },
  {
    description:
      'An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.',
  },
)

export const EntityTypesListSchema = t.Array(EntityTypesListItemSchema)

export const EntityRecognizerDocumentsSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    TestS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    InputFormat: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
  },
  { description: 'Describes the training documents submitted with an entity recognizer.' },
)

export const EntityRecognizerAnnotationsSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    TestS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  },
  { description: 'Describes the annotations associated with a entity recognizer.' },
)

export const EntityRecognizerEntityListSchema = t.Object(
  { S3Uri: t.Intersect([S3UriSchema, t.Unknown()]) },
  { description: 'Describes the entity list submitted with an entity recognizer.' },
)

export const EntityRecognizerAugmentedManifestsListSchema = t.Array(
  AugmentedManifestsListItemSchema,
)

export const EntityRecognizerInputDataConfigSchema = t.Object(
  {
    DataFormat: t.Optional(t.Intersect([EntityRecognizerDataFormatSchema, t.Unknown()])),
    EntityTypes: t.Intersect([EntityTypesListSchema, t.Unknown()]),
    Documents: t.Optional(t.Intersect([EntityRecognizerDocumentsSchema, t.Unknown()])),
    Annotations: t.Optional(t.Intersect([EntityRecognizerAnnotationsSchema, t.Unknown()])),
    EntityList: t.Optional(t.Intersect([EntityRecognizerEntityListSchema, t.Unknown()])),
    AugmentedManifests: t.Optional(
      t.Intersect([EntityRecognizerAugmentedManifestsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies the format and location of the input data.' },
)

export const CreateEntityRecognizerRequestSchema = t.Object(
  {
    RecognizerName: t.Intersect([ComprehendArnNameSchema, t.Unknown()]),
    VersionName: t.Optional(t.Intersect([VersionNameSchema, t.Unknown()])),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([EntityRecognizerInputDataConfigSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    ModelKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ModelPolicy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
  },
  { title: 'CreateEntityRecognizerRequest' },
)

export const CreateFlywheelResponseSchema = t.Object({
  FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  ActiveModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
})

export const LabelListItemSchema = t.String({ pattern: '^\\P{C}*$', maxLength: 5000 })

export const LabelsListSchema = t.Array(LabelListItemSchema, { maxItems: 1000 })

export const DocumentClassificationConfigSchema = t.Object(
  {
    Mode: t.Intersect([DocumentClassifierModeSchema, t.Unknown()]),
    Labels: t.Optional(t.Intersect([LabelsListSchema, t.Unknown()])),
  },
  { description: 'Configuration required for a custom classification model.' },
)

export const EntityRecognitionConfigSchema = t.Object(
  { EntityTypes: t.Intersect([EntityTypesListSchema, t.Unknown()]) },
  { description: 'Configuration required for an entity recognition model.' },
)

export const TaskConfigSchema = t.Object(
  {
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    DocumentClassificationConfig: t.Optional(
      t.Intersect([DocumentClassificationConfigSchema, t.Unknown()]),
    ),
    EntityRecognitionConfig: t.Optional(t.Intersect([EntityRecognitionConfigSchema, t.Unknown()])),
  },
  { description: 'Configuration about the custom classifier associated with the flywheel.' },
)

export const ModelTypeSchema = t.UnionEnum(['DOCUMENT_CLASSIFIER', 'ENTITY_RECOGNIZER'], {
  default: undefined,
})

export const FlywheelS3UriSchema = t.String({
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 512,
})

export const DataSecurityConfigSchema = t.Object(
  {
    ModelKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    DataLakeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
  },
  { description: 'Data security configuration.' },
)

export const CreateFlywheelRequestSchema = t.Object(
  {
    FlywheelName: t.Intersect([ComprehendArnNameSchema, t.Unknown()]),
    ActiveModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    TaskConfig: t.Optional(t.Intersect([TaskConfigSchema, t.Unknown()])),
    ModelType: t.Optional(t.Intersect([ModelTypeSchema, t.Unknown()])),
    DataLakeS3Uri: t.Intersect([FlywheelS3UriSchema, t.Unknown()]),
    DataSecurityConfig: t.Optional(t.Intersect([DataSecurityConfigSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFlywheelRequest' },
)

export const DeleteDocumentClassifierResponseSchema = t.Object({})

export const DeleteDocumentClassifierRequestSchema = t.Object(
  { DocumentClassifierArn: t.Intersect([DocumentClassifierArnSchema, t.Unknown()]) },
  { title: 'DeleteDocumentClassifierRequest' },
)

export const DeleteEndpointResponseSchema = t.Object({})

export const DeleteEndpointRequestSchema = t.Object(
  { EndpointArn: t.Intersect([ComprehendEndpointArnSchema, t.Unknown()]) },
  { title: 'DeleteEndpointRequest' },
)

export const DeleteEntityRecognizerResponseSchema = t.Object({})

export const DeleteEntityRecognizerRequestSchema = t.Object(
  { EntityRecognizerArn: t.Intersect([EntityRecognizerArnSchema, t.Unknown()]) },
  { title: 'DeleteEntityRecognizerRequest' },
)

export const DeleteFlywheelResponseSchema = t.Object({})

export const DeleteFlywheelRequestSchema = t.Object(
  { FlywheelArn: t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()]) },
  { title: 'DeleteFlywheelRequest' },
)

export const DeleteResourcePolicyResponseSchema = t.Object({})

export const PolicyRevisionIdSchema = t.String({ pattern: '[0-9A-Fa-f]+', maxLength: 64 })

export const DeleteResourcePolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ComprehendModelArnSchema, t.Unknown()]),
    PolicyRevisionId: t.Optional(t.Intersect([PolicyRevisionIdSchema, t.Unknown()])),
  },
  { title: 'DeleteResourcePolicyRequest' },
)

export const DatasetStatusSchema = t.UnionEnum(['CREATING', 'COMPLETED', 'FAILED'], {
  default: undefined,
})

export const AnyLengthStringSchema = t.String()

export const NumberOfDocumentsSchema = t.Integer({ maximum: 9007199254740991 })

export const TimestampSchema = t.Date()

export const DatasetPropertiesSchema = t.Object(
  {
    DatasetArn: t.Optional(t.Intersect([ComprehendDatasetArnSchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([ComprehendArnNameSchema, t.Unknown()])),
    DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    DatasetS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    NumberOfDocuments: t.Optional(t.Intersect([NumberOfDocumentsSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Properties associated with the dataset.' },
)

export const DescribeDatasetResponseSchema = t.Object({
  DatasetProperties: t.Optional(t.Intersect([DatasetPropertiesSchema, t.Unknown()])),
})

export const DescribeDatasetRequestSchema = t.Object(
  { DatasetArn: t.Intersect([ComprehendDatasetArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetRequest' },
)

export const JobIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export const ComprehendArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-]{1,64}/[a-zA-Z0-9](-*[a-zA-Z0-9])*((/dataset/[a-zA-Z0-9](-*[a-zA-Z0-9])*)|(/version/[a-zA-Z0-9](-*[a-zA-Z0-9])*))?',
  maxLength: 256,
})

export const JobNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const JobStatusSchema = t.UnionEnum(
  ['SUBMITTED', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'STOP_REQUESTED', 'STOPPED'],
  { default: undefined },
)

export const InputDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    InputFormat: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
    DocumentReaderConfig: t.Optional(t.Intersect([DocumentReaderConfigSchema, t.Unknown()])),
  },
  {
    description:
      'The input properties for an inference job. The document reader config field applies only to non-text inputs for custom analysis.',
  },
)

export const OutputDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  {
    description: '<p>Provides configuration parameters for the output of inference jobs.</p> <p/>',
  },
)

export const DocumentClassificationJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DocumentClassifierArn: t.Optional(t.Intersect([DocumentClassifierArnSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  { description: 'Provides information about a document classification job.' },
)

export const DescribeDocumentClassificationJobResponseSchema = t.Object({
  DocumentClassificationJobProperties: t.Optional(
    t.Intersect([DocumentClassificationJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeDocumentClassificationJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeDocumentClassificationJobRequest' },
)

export const JobNotFoundExceptionSchema = t.Unknown()

export const ModelStatusSchema = t.UnionEnum(
  [
    'SUBMITTED',
    'TRAINING',
    'DELETING',
    'STOP_REQUESTED',
    'STOPPED',
    'IN_ERROR',
    'TRAINED',
    'TRAINED_WITH_WARNING',
  ],
  { default: undefined },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const ClassifierEvaluationMetricsSchema = t.Object(
  {
    Accuracy: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Precision: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Recall: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    F1Score: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MicroPrecision: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MicroRecall: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MicroF1Score: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    HammingLoss: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the result metrics for the test data associated with an documentation classifier.',
  },
)

export const ClassifierMetadataSchema = t.Object(
  {
    NumberOfLabels: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NumberOfTrainedDocuments: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NumberOfTestDocuments: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EvaluationMetrics: t.Optional(t.Intersect([ClassifierEvaluationMetricsSchema, t.Unknown()])),
  },
  { description: 'Provides information about a document classifier.' },
)

export const DocumentClassifierPropertiesSchema = t.Object(
  {
    DocumentClassifierArn: t.Optional(t.Intersect([DocumentClassifierArnSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(
      t.Intersect([DocumentClassifierInputDataConfigSchema, t.Unknown()]),
    ),
    OutputDataConfig: t.Optional(
      t.Intersect([DocumentClassifierOutputDataConfigSchema, t.Unknown()]),
    ),
    ClassifierMetadata: t.Optional(t.Intersect([ClassifierMetadataSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([DocumentClassifierModeSchema, t.Unknown()])),
    ModelKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([VersionNameSchema, t.Unknown()])),
    SourceModelArn: t.Optional(t.Intersect([DocumentClassifierArnSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  { description: 'Provides information about a document classifier.' },
)

export const DescribeDocumentClassifierResponseSchema = t.Object({
  DocumentClassifierProperties: t.Optional(
    t.Intersect([DocumentClassifierPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeDocumentClassifierRequestSchema = t.Object(
  { DocumentClassifierArn: t.Intersect([DocumentClassifierArnSchema, t.Unknown()]) },
  { title: 'DescribeDocumentClassifierRequest' },
)

export const DominantLanguageDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  { description: 'Provides information about a dominant language detection job.' },
)

export const DescribeDominantLanguageDetectionJobResponseSchema = t.Object({
  DominantLanguageDetectionJobProperties: t.Optional(
    t.Intersect([DominantLanguageDetectionJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeDominantLanguageDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeDominantLanguageDetectionJobRequest' },
)

export const EndpointStatusSchema = t.UnionEnum(
  ['CREATING', 'DELETING', 'FAILED', 'IN_SERVICE', 'UPDATING'],
  { default: undefined },
)

export const EndpointPropertiesSchema = t.Object(
  {
    EndpointArn: t.Optional(t.Intersect([ComprehendEndpointArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EndpointStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    ModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DesiredModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DesiredInferenceUnits: t.Optional(t.Intersect([InferenceUnitsIntegerSchema, t.Unknown()])),
    CurrentInferenceUnits: t.Optional(t.Intersect([InferenceUnitsIntegerSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    DesiredDataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
  },
)

export const DescribeEndpointResponseSchema = t.Object({
  EndpointProperties: t.Optional(t.Intersect([EndpointPropertiesSchema, t.Unknown()])),
})

export const DescribeEndpointRequestSchema = t.Object(
  { EndpointArn: t.Intersect([ComprehendEndpointArnSchema, t.Unknown()]) },
  { title: 'DescribeEndpointRequest' },
)

export const EntitiesDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EntityRecognizerArn: t.Optional(t.Intersect([EntityRecognizerArnSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  { description: 'Provides information about an entities detection job.' },
)

export const DescribeEntitiesDetectionJobResponseSchema = t.Object({
  EntitiesDetectionJobProperties: t.Optional(
    t.Intersect([EntitiesDetectionJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeEntitiesDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeEntitiesDetectionJobRequest' },
)

export const EntityRecognizerEvaluationMetricsSchema = t.Object(
  {
    Precision: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Recall: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    F1Score: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Detailed information about the accuracy of an entity recognizer. ' },
)

export const EntityTypesEvaluationMetricsSchema = t.Object(
  {
    Precision: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Recall: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    F1Score: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Detailed information about the accuracy of an entity recognizer for a specific entity type. ',
  },
)

export const EntityRecognizerMetadataEntityTypesListItemSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    EvaluationMetrics: t.Optional(t.Intersect([EntityTypesEvaluationMetricsSchema, t.Unknown()])),
    NumberOfTrainMentions: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Individual item from the list of entity types in the metadata of an entity recognizer.',
  },
)

export const EntityRecognizerMetadataEntityTypesListSchema = t.Array(
  EntityRecognizerMetadataEntityTypesListItemSchema,
)

export const EntityRecognizerMetadataSchema = t.Object(
  {
    NumberOfTrainedDocuments: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NumberOfTestDocuments: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EvaluationMetrics: t.Optional(
      t.Intersect([EntityRecognizerEvaluationMetricsSchema, t.Unknown()]),
    ),
    EntityTypes: t.Optional(
      t.Intersect([EntityRecognizerMetadataEntityTypesListSchema, t.Unknown()]),
    ),
  },
  { description: 'Detailed information about an entity recognizer.' },
)

export const EntityRecognizerOutputDataConfigSchema = t.Object(
  { FlywheelStatsS3Prefix: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])) },
  { description: 'Output data configuration.' },
)

export const EntityRecognizerPropertiesSchema = t.Object(
  {
    EntityRecognizerArn: t.Optional(t.Intersect([EntityRecognizerArnSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([EntityRecognizerInputDataConfigSchema, t.Unknown()])),
    RecognizerMetadata: t.Optional(t.Intersect([EntityRecognizerMetadataSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    ModelKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([VersionNameSchema, t.Unknown()])),
    SourceModelArn: t.Optional(t.Intersect([EntityRecognizerArnSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(
      t.Intersect([EntityRecognizerOutputDataConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes information about an entity recognizer.' },
)

export const DescribeEntityRecognizerResponseSchema = t.Object({
  EntityRecognizerProperties: t.Optional(
    t.Intersect([EntityRecognizerPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeEntityRecognizerRequestSchema = t.Object(
  { EntityRecognizerArn: t.Intersect([EntityRecognizerArnSchema, t.Unknown()]) },
  { title: 'DescribeEntityRecognizerRequest' },
)

export const EventTypeStringSchema = t.String({ pattern: '[A-Z_]*', minLength: 1, maxLength: 40 })

export const TargetEventTypesSchema = t.Array(EventTypeStringSchema, { minItems: 1 })

export const EventsDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    TargetEventTypes: t.Optional(t.Intersect([TargetEventTypesSchema, t.Unknown()])),
  },
  { description: 'Provides information about an events detection job.' },
)

export const DescribeEventsDetectionJobResponseSchema = t.Object({
  EventsDetectionJobProperties: t.Optional(
    t.Intersect([EventsDetectionJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeEventsDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeEventsDetectionJobRequest' },
)

export const FlywheelStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const FlywheelIterationIdSchema = t.String({ pattern: '[0-9]{8}T[0-9]{6}Z', maxLength: 63 })

export const FlywheelPropertiesSchema = t.Object(
  {
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
    ActiveModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    TaskConfig: t.Optional(t.Intersect([TaskConfigSchema, t.Unknown()])),
    DataLakeS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    DataSecurityConfig: t.Optional(t.Intersect([DataSecurityConfigSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FlywheelStatusSchema, t.Unknown()])),
    ModelType: t.Optional(t.Intersect([ModelTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestFlywheelIteration: t.Optional(t.Intersect([FlywheelIterationIdSchema, t.Unknown()])),
  },
  { description: 'The flywheel properties.' },
)

export const DescribeFlywheelResponseSchema = t.Object({
  FlywheelProperties: t.Optional(t.Intersect([FlywheelPropertiesSchema, t.Unknown()])),
})

export const DescribeFlywheelRequestSchema = t.Object(
  { FlywheelArn: t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()]) },
  { title: 'DescribeFlywheelRequest' },
)

export const FlywheelIterationStatusSchema = t.UnionEnum(
  ['TRAINING', 'EVALUATING', 'COMPLETED', 'FAILED', 'STOP_REQUESTED', 'STOPPED'],
  { default: undefined },
)

export const FlywheelModelEvaluationMetricsSchema = t.Object(
  {
    AverageF1Score: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    AveragePrecision: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    AverageRecall: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    AverageAccuracy: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The evaluation metrics associated with the evaluated model.' },
)

export const FlywheelIterationPropertiesSchema = t.Object(
  {
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
    FlywheelIterationId: t.Optional(t.Intersect([FlywheelIterationIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FlywheelIterationStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    EvaluatedModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    EvaluatedModelMetrics: t.Optional(FlywheelModelEvaluationMetricsSchema),
    TrainedModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    TrainedModelMetrics: t.Optional(
      t.Intersect([FlywheelModelEvaluationMetricsSchema, t.Unknown()]),
    ),
    EvaluationManifestS3Prefix: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  },
  { description: 'The configuration properties of a flywheel iteration.' },
)

export const DescribeFlywheelIterationResponseSchema = t.Object({
  FlywheelIterationProperties: t.Optional(
    t.Intersect([FlywheelIterationPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeFlywheelIterationRequestSchema = t.Object(
  {
    FlywheelArn: t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()]),
    FlywheelIterationId: t.Intersect([FlywheelIterationIdSchema, t.Unknown()]),
  },
  { title: 'DescribeFlywheelIterationRequest' },
)

export const KeyPhrasesDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  { description: 'Provides information about a key phrases detection job.' },
)

export const DescribeKeyPhrasesDetectionJobResponseSchema = t.Object({
  KeyPhrasesDetectionJobProperties: t.Optional(
    t.Intersect([KeyPhrasesDetectionJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeKeyPhrasesDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeKeyPhrasesDetectionJobRequest' },
)

export const PiiOutputDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Provides configuration parameters for the output of PII entity detection jobs.' },
)

export const ListOfPiiEntityTypesSchema = t.Array(PiiEntityTypeSchema)

export const PiiEntitiesDetectionMaskModeSchema = t.UnionEnum(
  ['MASK', 'REPLACE_WITH_PII_ENTITY_TYPE'],
  { default: undefined },
)

export const MaskCharacterSchema = t.String({ pattern: '[!@#$%&*]', minLength: 1, maxLength: 1 })

export const RedactionConfigSchema = t.Object(
  {
    PiiEntityTypes: t.Optional(t.Intersect([ListOfPiiEntityTypesSchema, t.Unknown()])),
    MaskMode: t.Optional(t.Intersect([PiiEntitiesDetectionMaskModeSchema, t.Unknown()])),
    MaskCharacter: t.Optional(t.Intersect([MaskCharacterSchema, t.Unknown()])),
  },
  { description: 'Provides configuration parameters for PII entity redaction.' },
)

export const PiiEntitiesDetectionModeSchema = t.UnionEnum(['ONLY_REDACTION', 'ONLY_OFFSETS'], {
  default: undefined,
})

export const PiiEntitiesDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([PiiOutputDataConfigSchema, t.Unknown()])),
    RedactionConfig: t.Optional(t.Intersect([RedactionConfigSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([PiiEntitiesDetectionModeSchema, t.Unknown()])),
  },
  { description: 'Provides information about a PII entities detection job.' },
)

export const DescribePiiEntitiesDetectionJobResponseSchema = t.Object({
  PiiEntitiesDetectionJobProperties: t.Optional(PiiEntitiesDetectionJobPropertiesSchema),
})

export const DescribePiiEntitiesDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribePiiEntitiesDetectionJobRequest' },
)

export const DescribeResourcePolicyResponseSchema = t.Object({
  ResourcePolicy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  PolicyRevisionId: t.Optional(t.Intersect([PolicyRevisionIdSchema, t.Unknown()])),
})

export const DescribeResourcePolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ComprehendModelArnSchema, t.Unknown()]) },
  { title: 'DescribeResourcePolicyRequest' },
)

export const SentimentDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  { description: 'Provides information about a sentiment detection job.' },
)

export const DescribeSentimentDetectionJobResponseSchema = t.Object({
  SentimentDetectionJobProperties: t.Optional(
    t.Intersect([SentimentDetectionJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeSentimentDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeSentimentDetectionJobRequest' },
)

export const TargetedSentimentDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(InputDataConfigSchema),
    OutputDataConfig: t.Optional(OutputDataConfigSchema),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
  },
  { description: 'Provides information about a targeted sentiment detection job.' },
)

export const DescribeTargetedSentimentDetectionJobResponseSchema = t.Object({
  TargetedSentimentDetectionJobProperties: t.Optional(
    t.Intersect([TargetedSentimentDetectionJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeTargetedSentimentDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeTargetedSentimentDetectionJobRequest' },
)

export const TopicsDetectionJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    NumberOfTopics: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  { description: 'Provides information about a topic detection job.' },
)

export const DescribeTopicsDetectionJobResponseSchema = t.Object({
  TopicsDetectionJobProperties: t.Optional(
    t.Intersect([TopicsDetectionJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeTopicsDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeTopicsDetectionJobRequest' },
)

export const DetectDominantLanguageResponseSchema = t.Object({
  Languages: t.Optional(t.Intersect([ListOfDominantLanguagesSchema, t.Unknown()])),
})

export const DetectDominantLanguageRequestSchema = t.Object(
  { Text: t.Intersect([CustomerInputStringSchema, t.Unknown()]) },
  { title: 'DetectDominantLanguageRequest' },
)

export const BlockTypeSchema = t.UnionEnum(['LINE', 'WORD'], { default: undefined })

export const BoundingBoxSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Left: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Top: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The bounding box around the detected page or around an element on a document page. The left (x-coordinate) and top (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_BoundingBox.html">BoundingBox</a> in the Amazon Textract API reference.</p>',
  },
)

export const PointSchema = t.Object(
  {
    X: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Y: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The X and Y coordinates of a point on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Point.html">Point</a> in the Amazon Textract API reference.</p>',
  },
)

export const PolygonSchema = t.Array(PointSchema)

export const GeometrySchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Polygon: t.Optional(t.Intersect([PolygonSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about the location of items on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Geometry.html">Geometry</a> in the Amazon Textract API reference.</p>',
  },
)

export const StringListSchema = t.Array(StringSchema)

export const RelationshipTypeSchema = t.Literal('CHILD')

export const RelationshipsListItemSchema = t.Object(
  {
    Ids: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RelationshipTypeSchema, t.Unknown()])),
  },
  { description: 'List of child blocks for the current block.' },
)

export const ListOfRelationshipsSchema = t.Array(RelationshipsListItemSchema)

export const BlockSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BlockType: t.Optional(t.Intersect([BlockTypeSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Page: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Geometry: t.Optional(t.Intersect([GeometrySchema, t.Unknown()])),
    Relationships: t.Optional(t.Intersect([ListOfRelationshipsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about each word or line of text in the input document.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Block.html">Block</a> in the Amazon Textract API reference.</p>',
  },
)

export const ListOfBlocksSchema = t.Array(BlockSchema)

export const DetectEntitiesResponseSchema = t.Object({
  Entities: t.Optional(t.Intersect([ListOfEntitiesSchema, t.Unknown()])),
  DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  DocumentType: t.Optional(t.Intersect([ListOfDocumentTypeSchema, t.Unknown()])),
  Blocks: t.Optional(t.Intersect([ListOfBlocksSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([ListOfErrorsSchema, t.Unknown()])),
})

export const EntityRecognizerEndpointArnSchema = t.String({
  pattern:
    'arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer-endpoint/[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 256,
})

export const DetectEntitiesRequestSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([CustomerInputStringSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    EndpointArn: t.Optional(t.Intersect([EntityRecognizerEndpointArnSchema, t.Unknown()])),
    Bytes: t.Optional(t.Intersect([SemiStructuredDocumentBlobSchema, t.Unknown()])),
    DocumentReaderConfig: t.Optional(t.Intersect([DocumentReaderConfigSchema, t.Unknown()])),
  },
  { title: 'DetectEntitiesRequest' },
)

export const DetectKeyPhrasesResponseSchema = t.Object({
  KeyPhrases: t.Optional(t.Intersect([ListOfKeyPhrasesSchema, t.Unknown()])),
})

export const DetectKeyPhrasesRequestSchema = t.Object(
  {
    Text: t.Intersect([CustomerInputStringSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'DetectKeyPhrasesRequest' },
)

export const PiiEntitySchema = t.Object(
  {
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([PiiEntityTypeSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Provides information about a PII entity.' },
)

export const ListOfPiiEntitiesSchema = t.Array(PiiEntitySchema)

export const DetectPiiEntitiesResponseSchema = t.Object({
  Entities: t.Optional(t.Intersect([ListOfPiiEntitiesSchema, t.Unknown()])),
})

export const DetectPiiEntitiesRequestSchema = t.Object(
  {
    Text: t.Intersect([StringSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'DetectPiiEntitiesRequest' },
)

export const DetectSentimentResponseSchema = t.Object({
  Sentiment: t.Optional(t.Intersect([SentimentTypeSchema, t.Unknown()])),
  SentimentScore: t.Optional(t.Intersect([SentimentScoreSchema, t.Unknown()])),
})

export const DetectSentimentRequestSchema = t.Object(
  {
    Text: t.Intersect([CustomerInputStringSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'DetectSentimentRequest' },
)

export const DetectSyntaxResponseSchema = t.Object({
  SyntaxTokens: t.Optional(t.Intersect([ListOfSyntaxTokensSchema, t.Unknown()])),
})

export const DetectSyntaxRequestSchema = t.Object(
  {
    Text: t.Intersect([CustomerInputStringSchema, t.Unknown()]),
    LanguageCode: t.Intersect([SyntaxLanguageCodeSchema, t.Unknown()]),
  },
  { title: 'DetectSyntaxRequest' },
)

export const DetectTargetedSentimentResponseSchema = t.Object({
  Entities: t.Optional(t.Intersect([ListOfTargetedSentimentEntitiesSchema, t.Unknown()])),
})

export const DetectTargetedSentimentRequestSchema = t.Object(
  {
    Text: t.Intersect([CustomerInputStringSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'DetectTargetedSentimentRequest' },
)

export const ImportModelResponseSchema = t.Object({
  ModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
})

export const ImportModelRequestSchema = t.Object(
  {
    SourceModelArn: t.Intersect([ComprehendModelArnSchema, t.Unknown()]),
    ModelName: t.Optional(t.Intersect([ComprehendArnNameSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([VersionNameSchema, t.Unknown()])),
    ModelKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'ImportModelRequest' },
)

export const DatasetPropertiesListSchema = t.Array(DatasetPropertiesSchema)

export const ListDatasetsResponseSchema = t.Object({
  DatasetPropertiesList: t.Optional(t.Intersect([DatasetPropertiesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DatasetFilterSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Filter the datasets based on creation time or dataset status.' },
)

export const MaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListDatasetsRequestSchema = t.Object(
  {
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([DatasetFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListDatasetsRequest' },
)

export const InvalidFilterExceptionSchema = t.Unknown()

export const DocumentClassificationJobPropertiesListSchema = t.Array(
  DocumentClassificationJobPropertiesSchema,
)

export const ListDocumentClassificationJobsResponseSchema = t.Object({
  DocumentClassificationJobPropertiesList: t.Optional(
    t.Intersect([DocumentClassificationJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DocumentClassificationJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of document classification jobs. For more information, see the operation. You can provide only one filter parameter in each request.',
  },
)

export const ListDocumentClassificationJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([DocumentClassificationJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListDocumentClassificationJobsRequest' },
)

export const DocumentClassifierSummarySchema = t.Object(
  {
    DocumentClassifierName: t.Optional(t.Intersect([ComprehendArnNameSchema, t.Unknown()])),
    NumberOfVersions: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LatestVersionCreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestVersionName: t.Optional(t.Intersect([VersionNameSchema, t.Unknown()])),
    LatestVersionStatus: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
  },
  { description: 'Describes information about a document classifier and its versions.' },
)

export const DocumentClassifierSummariesListSchema = t.Array(DocumentClassifierSummarySchema)

export const ListDocumentClassifierSummariesResponseSchema = t.Object({
  DocumentClassifierSummariesList: t.Optional(
    t.Intersect([DocumentClassifierSummariesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListDocumentClassifierSummariesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListDocumentClassifierSummariesRequest' },
)

export const DocumentClassifierPropertiesListSchema = t.Array(DocumentClassifierPropertiesSchema)

export const ListDocumentClassifiersResponseSchema = t.Object({
  DocumentClassifierPropertiesList: t.Optional(
    t.Intersect([DocumentClassifierPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DocumentClassifierFilterSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    DocumentClassifierName: t.Optional(t.Intersect([ComprehendArnNameSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of document classifiers. You can only specify one filtering parameter in a request. For more information, see the <code>ListDocumentClassifiers</code> operation.',
  },
)

export const ListDocumentClassifiersRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([DocumentClassifierFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListDocumentClassifiersRequest' },
)

export const DominantLanguageDetectionJobPropertiesListSchema = t.Array(
  DominantLanguageDetectionJobPropertiesSchema,
)

export const ListDominantLanguageDetectionJobsResponseSchema = t.Object({
  DominantLanguageDetectionJobPropertiesList: t.Optional(
    t.Intersect([DominantLanguageDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DominantLanguageDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export const ListDominantLanguageDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([DominantLanguageDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListDominantLanguageDetectionJobsRequest' },
)

export const EndpointPropertiesListSchema = t.Array(EndpointPropertiesSchema)

export const ListEndpointsResponseSchema = t.Object({
  EndpointPropertiesList: t.Optional(t.Intersect([EndpointPropertiesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EndpointFilterSchema = t.Object(
  {
    ModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EndpointStatusSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The filter used to determine which endpoints are returned. You can filter jobs on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
  },
)

export const ListEndpointsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([EndpointFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListEndpointsRequest' },
)

export const EntitiesDetectionJobPropertiesListSchema = t.Array(
  EntitiesDetectionJobPropertiesSchema,
)

export const ListEntitiesDetectionJobsResponseSchema = t.Object({
  EntitiesDetectionJobPropertiesList: t.Optional(
    t.Intersect([EntitiesDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EntitiesDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export const ListEntitiesDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([EntitiesDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListEntitiesDetectionJobsRequest' },
)

export const EntityRecognizerSummarySchema = t.Object(
  {
    RecognizerName: t.Optional(t.Intersect([ComprehendArnNameSchema, t.Unknown()])),
    NumberOfVersions: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LatestVersionCreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestVersionName: t.Optional(t.Intersect([VersionNameSchema, t.Unknown()])),
    LatestVersionStatus: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
  },
  { description: ' Describes the information about an entity recognizer and its versions.' },
)

export const EntityRecognizerSummariesListSchema = t.Array(EntityRecognizerSummarySchema)

export const ListEntityRecognizerSummariesResponseSchema = t.Object({
  EntityRecognizerSummariesList: t.Optional(
    t.Intersect([EntityRecognizerSummariesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListEntityRecognizerSummariesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListEntityRecognizerSummariesRequest' },
)

export const EntityRecognizerPropertiesListSchema = t.Array(EntityRecognizerPropertiesSchema)

export const ListEntityRecognizersResponseSchema = t.Object({
  EntityRecognizerPropertiesList: t.Optional(
    t.Intersect([EntityRecognizerPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EntityRecognizerFilterSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    RecognizerName: t.Optional(t.Intersect([ComprehendArnNameSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of entity recognizers. You can only specify one filtering parameter in a request. For more information, see the <code>ListEntityRecognizers</code> operation./&gt;',
  },
)

export const ListEntityRecognizersRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([EntityRecognizerFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListEntityRecognizersRequest' },
)

export const EventsDetectionJobPropertiesListSchema = t.Array(EventsDetectionJobPropertiesSchema)

export const ListEventsDetectionJobsResponseSchema = t.Object({
  EventsDetectionJobPropertiesList: t.Optional(
    t.Intersect([EventsDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EventsDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides information for filtering a list of event detection jobs.' },
)

export const ListEventsDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([EventsDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListEventsDetectionJobsRequest' },
)

export const FlywheelIterationPropertiesListSchema = t.Array(FlywheelIterationPropertiesSchema)

export const ListFlywheelIterationHistoryResponseSchema = t.Object({
  FlywheelIterationPropertiesList: t.Optional(
    t.Intersect([FlywheelIterationPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FlywheelIterationFilterSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Filter the flywheel iterations based on creation time.' },
)

export const ListFlywheelIterationHistoryRequestSchema = t.Object(
  {
    FlywheelArn: t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([FlywheelIterationFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListFlywheelIterationHistoryRequest' },
)

export const FlywheelSummarySchema = t.Object(
  {
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
    ActiveModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DataLakeS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FlywheelStatusSchema, t.Unknown()])),
    ModelType: t.Optional(t.Intersect([ModelTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestFlywheelIteration: t.Optional(t.Intersect([FlywheelIterationIdSchema, t.Unknown()])),
  },
  { description: 'Flywheel summary information.' },
)

export const FlywheelSummaryListSchema = t.Array(FlywheelSummarySchema)

export const ListFlywheelsResponseSchema = t.Object({
  FlywheelSummaryList: t.Optional(t.Intersect([FlywheelSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FlywheelFilterSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([FlywheelStatusSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Filter the flywheels based on creation time or flywheel status.' },
)

export const ListFlywheelsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([FlywheelFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListFlywheelsRequest' },
)

export const KeyPhrasesDetectionJobPropertiesListSchema = t.Array(
  KeyPhrasesDetectionJobPropertiesSchema,
)

export const ListKeyPhrasesDetectionJobsResponseSchema = t.Object({
  KeyPhrasesDetectionJobPropertiesList: t.Optional(
    t.Intersect([KeyPhrasesDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const KeyPhrasesDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export const ListKeyPhrasesDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([KeyPhrasesDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListKeyPhrasesDetectionJobsRequest' },
)

export const PiiEntitiesDetectionJobPropertiesListSchema = t.Array(
  PiiEntitiesDetectionJobPropertiesSchema,
)

export const ListPiiEntitiesDetectionJobsResponseSchema = t.Object({
  PiiEntitiesDetectionJobPropertiesList: t.Optional(
    t.Intersect([PiiEntitiesDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PiiEntitiesDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides information for filtering a list of PII entity detection jobs.' },
)

export const ListPiiEntitiesDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([PiiEntitiesDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListPiiEntitiesDetectionJobsRequest' },
)

export const SentimentDetectionJobPropertiesListSchema = t.Array(
  SentimentDetectionJobPropertiesSchema,
)

export const ListSentimentDetectionJobsResponseSchema = t.Object({
  SentimentDetectionJobPropertiesList: t.Optional(
    t.Intersect([SentimentDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SentimentDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  },
)

export const ListSentimentDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([SentimentDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListSentimentDetectionJobsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ComprehendArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TargetedSentimentDetectionJobPropertiesListSchema = t.Array(
  TargetedSentimentDetectionJobPropertiesSchema,
)

export const ListTargetedSentimentDetectionJobsResponseSchema = t.Object({
  TargetedSentimentDetectionJobPropertiesList: t.Optional(
    t.Intersect([TargetedSentimentDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TargetedSentimentDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the <code>ListTargetedSentimentDetectionJobs</code> operation.',
  },
)

export const ListTargetedSentimentDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([TargetedSentimentDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListTargetedSentimentDetectionJobsRequest' },
)

export const TopicsDetectionJobPropertiesListSchema = t.Array(TopicsDetectionJobPropertiesSchema)

export const ListTopicsDetectionJobsResponseSchema = t.Object({
  TopicsDetectionJobPropertiesList: t.Optional(
    t.Intersect([TopicsDetectionJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TopicsDetectionJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering topic detection jobs. For more information, see .',
  },
)

export const ListTopicsDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([TopicsDetectionJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListTopicsDetectionJobsRequest' },
)

export const PutResourcePolicyResponseSchema = t.Object({
  PolicyRevisionId: t.Optional(t.Intersect([PolicyRevisionIdSchema, t.Unknown()])),
})

export const PutResourcePolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ComprehendModelArnSchema, t.Unknown()]),
    ResourcePolicy: t.Intersect([PolicySchema, t.Unknown()]),
    PolicyRevisionId: t.Optional(t.Intersect([PolicyRevisionIdSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const StartDocumentClassificationJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  DocumentClassifierArn: t.Optional(t.Intersect([DocumentClassifierArnSchema, t.Unknown()])),
})

export const StartDocumentClassificationJobRequestSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    DocumentClassifierArn: t.Optional(t.Intersect([DocumentClassifierArnSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  { title: 'StartDocumentClassificationJobRequest' },
)

export const StartDominantLanguageDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StartDominantLanguageDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartDominantLanguageDetectionJobRequest' },
)

export const StartEntitiesDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  EntityRecognizerArn: t.Optional(t.Intersect([EntityRecognizerArnSchema, t.Unknown()])),
})

export const StartEntitiesDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    EntityRecognizerArn: t.Optional(t.Intersect([EntityRecognizerArnSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  { title: 'StartEntitiesDetectionJobRequest' },
)

export const StartEventsDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StartEventsDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    TargetEventTypes: t.Intersect([TargetEventTypesSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartEventsDetectionJobRequest' },
)

export const StartFlywheelIterationResponseSchema = t.Object({
  FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  FlywheelIterationId: t.Optional(t.Intersect([FlywheelIterationIdSchema, t.Unknown()])),
})

export const StartFlywheelIterationRequestSchema = t.Object(
  {
    FlywheelArn: t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
  },
  { title: 'StartFlywheelIterationRequest' },
)

export const StartKeyPhrasesDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StartKeyPhrasesDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartKeyPhrasesDetectionJobRequest' },
)

export const StartPiiEntitiesDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StartPiiEntitiesDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    Mode: t.Intersect([PiiEntitiesDetectionModeSchema, t.Unknown()]),
    RedactionConfig: t.Optional(t.Intersect([RedactionConfigSchema, t.Unknown()])),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartPiiEntitiesDetectionJobRequest' },
)

export const StartSentimentDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StartSentimentDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartSentimentDetectionJobRequest' },
)

export const StartTargetedSentimentDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StartTargetedSentimentDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: InputDataConfigSchema,
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartTargetedSentimentDetectionJobRequest' },
)

export const StartTopicsDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobArn: t.Optional(t.Intersect([ComprehendArnSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const NumberOfTopicsIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const StartTopicsDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    NumberOfTopics: t.Optional(t.Intersect([NumberOfTopicsIntegerSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartTopicsDetectionJobRequest' },
)

export const StopDominantLanguageDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopDominantLanguageDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopDominantLanguageDetectionJobRequest' },
)

export const StopEntitiesDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopEntitiesDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopEntitiesDetectionJobRequest' },
)

export const StopEventsDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopEventsDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopEventsDetectionJobRequest' },
)

export const StopKeyPhrasesDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopKeyPhrasesDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopKeyPhrasesDetectionJobRequest' },
)

export const StopPiiEntitiesDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopPiiEntitiesDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopPiiEntitiesDetectionJobRequest' },
)

export const StopSentimentDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopSentimentDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopSentimentDetectionJobRequest' },
)

export const StopTargetedSentimentDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopTargetedSentimentDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopTargetedSentimentDetectionJobRequest' },
)

export const StopTrainingDocumentClassifierResponseSchema = t.Object({})

export const StopTrainingDocumentClassifierRequestSchema = t.Object(
  { DocumentClassifierArn: t.Intersect([DocumentClassifierArnSchema, t.Unknown()]) },
  { title: 'StopTrainingDocumentClassifierRequest' },
)

export const StopTrainingEntityRecognizerResponseSchema = t.Object({})

export const StopTrainingEntityRecognizerRequestSchema = t.Object(
  { EntityRecognizerArn: t.Intersect([EntityRecognizerArnSchema, t.Unknown()]) },
  { title: 'StopTrainingEntityRecognizerRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ComprehendArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ComprehendArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const TooManyTagKeysExceptionSchema = t.Unknown()

export const UpdateEndpointResponseSchema = t.Object({
  DesiredModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
})

export const UpdateEndpointRequestSchema = t.Object(
  {
    EndpointArn: t.Intersect([ComprehendEndpointArnSchema, t.Unknown()]),
    DesiredModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DesiredInferenceUnits: t.Optional(t.Intersect([InferenceUnitsIntegerSchema, t.Unknown()])),
    DesiredDataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    FlywheelArn: t.Optional(t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()])),
  },
  { title: 'UpdateEndpointRequest' },
)

export const UpdateFlywheelResponseSchema = t.Object({
  FlywheelProperties: t.Optional(t.Intersect([FlywheelPropertiesSchema, t.Unknown()])),
})

export const UpdateDataSecurityConfigSchema = t.Object(
  {
    ModelKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
  },
  { description: 'Data security configuration.' },
)

export const UpdateFlywheelRequestSchema = t.Object(
  {
    FlywheelArn: t.Intersect([ComprehendFlywheelArnSchema, t.Unknown()]),
    ActiveModelArn: t.Optional(t.Intersect([ComprehendModelArnSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    DataSecurityConfig: t.Optional(t.Intersect([UpdateDataSecurityConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateFlywheelRequest' },
)
