import { t } from 'elysia'

export const UIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DocumentMetadataSchema = t.Object(
  { Pages: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])) },
  { description: 'Information about the input document.' },
)

export const BlockTypeSchema = t.UnionEnum(
  [
    'KEY_VALUE_SET',
    'PAGE',
    'LINE',
    'WORD',
    'TABLE',
    'CELL',
    'SELECTION_ELEMENT',
    'MERGED_CELL',
    'TITLE',
    'QUERY',
    'QUERY_RESULT',
    'SIGNATURE',
    'TABLE_TITLE',
    'TABLE_FOOTER',
  ],
  { default: undefined },
)

export const PercentSchema = t.Number({ format: 'float', minimum: 0, maximum: 100 })

export const StringSchema = t.String()

export const TextTypeSchema = t.UnionEnum(['HANDWRITING', 'PRINTED'], { default: undefined })

export const FloatSchema = t.Number({ format: 'float' })

export const BoundingBoxSchema = t.Object(
  {
    Width: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Left: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Top: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The bounding box around the detected page, text, key-value pair, table, table cell, or selection element on a document page. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall document page size. For example, if the input image is 700 x 200 pixels, and the top-left coordinate of the bounding box is 350 x 50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall document page dimension. For example, if the document page size is 700 x 200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p>',
  },
)

export const PointSchema = t.Object(
  {
    X: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Y: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The X and Y coordinates of a point on a document page. The X and Y values that are returned are ratios of the overall document page size. For example, if the input document is 700 x 200 and the operation returns X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the document page.</p> <p>An array of <code>Point</code> objects, <code>Polygon</code>, is returned by <a>DetectDocumentText</a>. <code>Polygon</code> represents a fine-grained polygon around detected text. For more information, see Geometry in the Amazon Textract Developer Guide. </p>',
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
      'Information about where the following items are located on a document page: detected page, text, key-value pairs, tables, table cells, and selection elements.',
  },
)

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const RelationshipTypeSchema = t.UnionEnum(
  [
    'VALUE',
    'CHILD',
    'COMPLEX_FEATURES',
    'MERGED_CELL',
    'TITLE',
    'ANSWER',
    'TABLE',
    'TABLE_TITLE',
    'TABLE_FOOTER',
  ],
  { default: undefined },
)

export const IdListSchema = t.Array(NonEmptyStringSchema)

export const RelationshipSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RelationshipTypeSchema, t.Unknown()])),
    Ids: t.Optional(t.Intersect([IdListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about how blocks are related to each other. A <code>Block</code> object contains 0 or more <code>Relation</code> objects in a list, <code>Relationships</code>. For more information, see <a>Block</a>.</p> <p>The <code>Type</code> element provides the type of the relationship for all blocks in the <code>IDs</code> array. </p>',
  },
)

export const RelationshipListSchema = t.Array(RelationshipSchema)

export const EntityTypeSchema = t.UnionEnum(
  [
    'KEY',
    'VALUE',
    'COLUMN_HEADER',
    'TABLE_TITLE',
    'TABLE_FOOTER',
    'TABLE_SECTION_TITLE',
    'TABLE_SUMMARY',
    'STRUCTURED_TABLE',
    'SEMI_STRUCTURED_TABLE',
  ],
  { default: undefined },
)

export const EntityTypesSchema = t.Array(EntityTypeSchema)

export const SelectionStatusSchema = t.UnionEnum(['SELECTED', 'NOT_SELECTED'], {
  default: undefined,
})

export const QueryInputSchema = t.String({
  pattern: '^[a-zA-Z0-9\\s!"\\#\\$%\'&\\(\\)\\*\\+\\,\\-\\./:;=\\?@\\[\\\\\\]\\^_`\\{\\|\\}~><]+$',
  minLength: 1,
  maxLength: 200,
})

export const QueryPageSchema = t.String({ pattern: '^[0-9\\*\\-]+$', minLength: 1, maxLength: 9 })

export const QueryPagesSchema = t.Array(QueryPageSchema, { minItems: 1 })

export const QuerySchema = t.Object(
  {
    Text: t.Intersect([QueryInputSchema, t.Unknown()]),
    Alias: t.Optional(t.Intersect([QueryInputSchema, t.Unknown()])),
    Pages: t.Optional(t.Intersect([QueryPagesSchema, t.Unknown()])),
  },
  {
    description:
      'Each query contains the question you want to ask in the Text and the alias you want to associate.',
  },
)

export const BlockSchema = t.Object(
  {
    BlockType: t.Optional(t.Intersect([BlockTypeSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TextType: t.Optional(t.Intersect([TextTypeSchema, t.Unknown()])),
    RowIndex: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    ColumnIndex: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    RowSpan: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    ColumnSpan: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    Geometry: t.Optional(t.Intersect([GeometrySchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Relationships: t.Optional(t.Intersect([RelationshipListSchema, t.Unknown()])),
    EntityTypes: t.Optional(t.Intersect([EntityTypesSchema, t.Unknown()])),
    SelectionStatus: t.Optional(t.Intersect([SelectionStatusSchema, t.Unknown()])),
    Page: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    Query: t.Optional(t.Intersect([QuerySchema, t.Unknown()])),
  },
  {
    description:
      '<p>A <code>Block</code> represents items that are recognized in a document within a group of pixels close to each other. The information returned in a <code>Block</code> object depends on the type of operation. In text detection for documents (for example <a>DetectDocumentText</a>), you get information about the detected words and lines of text. In text analysis (for example <a>AnalyzeDocument</a>), you can also get information about the fields, tables, and selection elements that are detected in the document.</p> <p>An array of <code>Block</code> objects is returned by both synchronous and asynchronous operations. In synchronous operations, such as <a>DetectDocumentText</a>, the array of <code>Block</code> objects is the entire set of results. In asynchronous operations, such as <a>GetDocumentAnalysis</a>, the array is returned over one or more responses.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/how-it-works.html">How Amazon Textract Works</a>.</p>',
  },
)

export const BlockListSchema = t.Array(BlockSchema)

export const HumanLoopArnSchema = t.String({ maxLength: 256 })

export const HumanLoopActivationReasonSchema = t.String()

export const HumanLoopActivationReasonsSchema = t.Array(HumanLoopActivationReasonSchema, {
  minItems: 1,
})

export const HumanLoopActivationConditionsEvaluationResultsSchema = t.String({ maxLength: 10240 })

export const HumanLoopActivationOutputSchema = t.Object(
  {
    HumanLoopArn: t.Optional(t.Intersect([HumanLoopArnSchema, t.Unknown()])),
    HumanLoopActivationReasons: t.Optional(
      t.Intersect([HumanLoopActivationReasonsSchema, t.Unknown()]),
    ),
    HumanLoopActivationConditionsEvaluationResults: t.Optional(
      t.Intersect([HumanLoopActivationConditionsEvaluationResultsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
  },
)

export const AnalyzeDocumentResponseSchema = t.Object({
  DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  Blocks: t.Optional(t.Intersect([BlockListSchema, t.Unknown()])),
  HumanLoopActivationOutput: t.Optional(
    t.Intersect([HumanLoopActivationOutputSchema, t.Unknown()]),
  ),
  AnalyzeDocumentModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ImageBlobSchema = t.String({ minLength: 1, maxLength: 10485760 })

export const S3BucketSchema = t.String({
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 3,
  maxLength: 255,
})

export const S3ObjectNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })

export const S3ObjectVersionSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })

export const S3ObjectSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([S3ObjectNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The S3 bucket name and file name that identifies the document.</p> <p>The AWS Region for the S3 bucket that contains the document must match the Region that you use for Amazon Textract operations.</p> <p>For Amazon Textract to process a file in an S3 bucket, the user must have permission to access the S3 bucket and file. </p>',
  },
)

export const DocumentSchema = t.Object(
  {
    Bytes: t.Optional(t.Intersect([ImageBlobSchema, t.Unknown()])),
    S3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The input document, either as bytes or as an S3 object.</p> <p>You pass image bytes to an Amazon Textract API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass a document loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64 encoded. Your code might not need to encode document file bytes if you're using an AWS SDK to call Amazon Textract API operations. </p> <p>You pass images stored in an S3 bucket to an Amazon Textract API operation by using the <code>S3Object</code> property. Documents stored in an S3 bucket don't need to be base64 encoded.</p> <p>The AWS Region for the S3 bucket that contains the S3 object must match the AWS Region that you use for Amazon Textract operations.</p> <p>If you use the AWS CLI to call Amazon Textract operations, passing image bytes using the Bytes property isn't supported. You must first upload the document to an Amazon S3 bucket, and then call the operation using the S3Object property.</p> <p>For Amazon Textract to process an S3 object, the user must have permission to access the S3 object. </p>",
  },
)

export const FeatureTypeSchema = t.UnionEnum(['TABLES', 'FORMS', 'QUERIES', 'SIGNATURES'], {
  default: undefined,
})

export const FeatureTypesSchema = t.Array(FeatureTypeSchema)

export const HumanLoopNameSchema = t.String({
  pattern: '^[a-z0-9](-*[a-z0-9])*',
  minLength: 1,
  maxLength: 63,
})

export const FlowDefinitionArnSchema = t.String({ maxLength: 256 })

export const ContentClassifierSchema = t.UnionEnum(
  ['FreeOfPersonallyIdentifiableInformation', 'FreeOfAdultContent'],
  { default: undefined },
)

export const ContentClassifiersSchema = t.Array(ContentClassifierSchema, { maxItems: 256 })

export const HumanLoopDataAttributesSchema = t.Object(
  { ContentClassifiers: t.Optional(t.Intersect([ContentClassifiersSchema, t.Unknown()])) },
  {
    description:
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information and adult content. ',
  },
)

export const HumanLoopConfigSchema = t.Object(
  {
    HumanLoopName: t.Intersect([HumanLoopNameSchema, t.Unknown()]),
    FlowDefinitionArn: t.Intersect([FlowDefinitionArnSchema, t.Unknown()]),
    DataAttributes: t.Optional(t.Intersect([HumanLoopDataAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'Sets up the human review workflow the document will be sent to if one of the conditions is met. You can also set certain attributes of the image before review. ',
  },
)

export const QueriesSchema = t.Array(QuerySchema, { minItems: 1 })

export const QueriesConfigSchema = t.Object(
  { Queries: t.Intersect([QueriesSchema, t.Unknown()]) },
  { description: '<p/>' },
)

export const AnalyzeDocumentRequestSchema = t.Object(
  {
    Document: t.Intersect([DocumentSchema, t.Unknown()]),
    FeatureTypes: t.Intersect([FeatureTypesSchema, t.Unknown()]),
    HumanLoopConfig: t.Optional(t.Intersect([HumanLoopConfigSchema, t.Unknown()])),
    QueriesConfig: t.Optional(t.Intersect([QueriesConfigSchema, t.Unknown()])),
  },
  { title: 'AnalyzeDocumentRequest' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const InvalidS3ObjectExceptionSchema = t.Unknown()

export const UnsupportedDocumentExceptionSchema = t.Unknown()

export const DocumentTooLargeExceptionSchema = t.Unknown()

export const BadDocumentExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ProvisionedThroughputExceededExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const HumanLoopQuotaExceededExceptionSchema = t.Unknown()

export const ExpenseTypeSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description: 'An object used to store information about the Type detected by Amazon Textract.',
  },
)

export const ExpenseDetectionSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Geometry: t.Optional(GeometrySchema),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'An object used to store information about the Value or Label detected by Amazon Textract.',
  },
)

export const ExpenseCurrencySchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  { description: 'Returns the kind of currency detected.' },
)

export const StringListSchema = t.Array(StringSchema)

export const ExpenseGroupPropertySchema = t.Object(
  {
    Types: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Shows the group that a certain key belongs to. This helps differentiate between names and addresses for different organizations, that can be hard to determine via JSON response.',
  },
)

export const ExpenseGroupPropertyListSchema = t.Array(ExpenseGroupPropertySchema)

export const ExpenseFieldSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ExpenseTypeSchema, t.Unknown()])),
    LabelDetection: t.Optional(t.Intersect([ExpenseDetectionSchema, t.Unknown()])),
    ValueDetection: t.Optional(t.Intersect([ExpenseDetectionSchema, t.Unknown()])),
    PageNumber: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    Currency: t.Optional(t.Intersect([ExpenseCurrencySchema, t.Unknown()])),
    GroupProperties: t.Optional(t.Intersect([ExpenseGroupPropertyListSchema, t.Unknown()])),
  },
  {
    description:
      'Breakdown of detected information, seperated into the catagories Type, LabelDetection, and ValueDetection',
  },
)

export const ExpenseFieldListSchema = t.Array(ExpenseFieldSchema)

export const LineItemFieldsSchema = t.Object(
  { LineItemExpenseFields: t.Optional(t.Intersect([ExpenseFieldListSchema, t.Unknown()])) },
  {
    description:
      "A structure that holds information about the different lines found in a document's tables.",
  },
)

export const LineItemListSchema = t.Array(LineItemFieldsSchema)

export const LineItemGroupSchema = t.Object(
  {
    LineItemGroupIndex: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    LineItems: t.Optional(t.Intersect([LineItemListSchema, t.Unknown()])),
  },
  {
    description:
      "A grouping of tables which contain LineItems, with each table identified by the table's <code>LineItemGroupIndex</code>.",
  },
)

export const LineItemGroupListSchema = t.Array(LineItemGroupSchema)

export const ExpenseDocumentSchema = t.Object(
  {
    ExpenseIndex: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    SummaryFields: t.Optional(t.Intersect([ExpenseFieldListSchema, t.Unknown()])),
    LineItemGroups: t.Optional(t.Intersect([LineItemGroupListSchema, t.Unknown()])),
    Blocks: t.Optional(t.Intersect([BlockListSchema, t.Unknown()])),
  },
  { description: 'The structure holding all the information returned by AnalyzeExpense' },
)

export const ExpenseDocumentListSchema = t.Array(ExpenseDocumentSchema)

export const AnalyzeExpenseResponseSchema = t.Object({
  DocumentMetadata: t.Optional(DocumentMetadataSchema),
  ExpenseDocuments: t.Optional(t.Intersect([ExpenseDocumentListSchema, t.Unknown()])),
})

export const AnalyzeExpenseRequestSchema = t.Object(
  { Document: DocumentSchema },
  { title: 'AnalyzeExpenseRequest' },
)

export const ValueTypeSchema = t.Literal('DATE')

export const NormalizedValueSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValueType: t.Optional(t.Intersect([ValueTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information relating to dates in a document, including the type of value, and the value.',
  },
)

export const AnalyzeIDDetectionsSchema = t.Object(
  {
    Text: t.Intersect([StringSchema, t.Unknown()]),
    NormalizedValue: t.Optional(t.Intersect([NormalizedValueSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  { description: 'Used to contain the information detected by an AnalyzeID operation.' },
)

export const IdentityDocumentFieldSchema = t.Object(
  {
    Type: t.Optional(AnalyzeIDDetectionsSchema),
    ValueDetection: t.Optional(AnalyzeIDDetectionsSchema),
  },
  {
    description:
      'Structure containing both the normalized type of the extracted information and the text associated with it. These are extracted as Type and Value respectively.',
  },
)

export const IdentityDocumentFieldListSchema = t.Array(IdentityDocumentFieldSchema)

export const IdentityDocumentSchema = t.Object(
  {
    DocumentIndex: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    IdentityDocumentFields: t.Optional(t.Intersect([IdentityDocumentFieldListSchema, t.Unknown()])),
    Blocks: t.Optional(t.Intersect([BlockListSchema, t.Unknown()])),
  },
  { description: 'The structure that lists each document processed in an AnalyzeID operation.' },
)

export const IdentityDocumentListSchema = t.Array(IdentityDocumentSchema)

export const AnalyzeIDResponseSchema = t.Object({
  IdentityDocuments: t.Optional(t.Intersect([IdentityDocumentListSchema, t.Unknown()])),
  DocumentMetadata: t.Optional(DocumentMetadataSchema),
  AnalyzeIDModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DocumentPagesSchema = t.Array(DocumentSchema, { minItems: 1, maxItems: 2 })

export const AnalyzeIDRequestSchema = t.Object(
  { DocumentPages: t.Intersect([DocumentPagesSchema, t.Unknown()]) },
  { title: 'AnalyzeIDRequest' },
)

export const DetectDocumentTextResponseSchema = t.Object({
  DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  Blocks: t.Optional(t.Intersect([BlockListSchema, t.Unknown()])),
  DetectDocumentTextModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DetectDocumentTextRequestSchema = t.Object(
  { Document: t.Intersect([DocumentSchema, t.Unknown()]) },
  { title: 'DetectDocumentTextRequest' },
)

export const JobStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'PARTIAL_SUCCESS'],
  { default: undefined },
)

export const PaginationTokenSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 })

export const ErrorCodeSchema = t.String()

export const PagesSchema = t.Array(UIntegerSchema)

export const WarningSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    Pages: t.Optional(t.Intersect([PagesSchema, t.Unknown()])),
  },
  {
    description:
      'A warning about an issue that occurred during asynchronous text analysis (<a>StartDocumentAnalysis</a>) or asynchronous document text detection (<a>StartDocumentTextDetection</a>). ',
  },
)

export const WarningsSchema = t.Array(WarningSchema)

export const StatusMessageSchema = t.String()

export const GetDocumentAnalysisResponseSchema = t.Object({
  DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Blocks: t.Optional(t.Intersect([BlockListSchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  AnalyzeDocumentModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const JobIdSchema = t.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 64 })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const GetDocumentAnalysisRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetDocumentAnalysisRequest' },
)

export const InvalidJobIdExceptionSchema = t.Unknown()

export const InvalidKMSKeyExceptionSchema = t.Unknown()

export const GetDocumentTextDetectionResponseSchema = t.Object({
  DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Blocks: t.Optional(t.Intersect([BlockListSchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  DetectDocumentTextModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetDocumentTextDetectionRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetDocumentTextDetectionRequest' },
)

export const GetExpenseAnalysisResponseSchema = t.Object({
  DocumentMetadata: t.Optional(t.Intersect([DocumentMetadataSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  ExpenseDocuments: t.Optional(t.Intersect([ExpenseDocumentListSchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  AnalyzeExpenseModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetExpenseAnalysisRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetExpenseAnalysisRequest' },
)

export const PredictionSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information regarding predicted values returned by Amazon Textract operations, including the predicted value and the confidence in the predicted value.',
  },
)

export const PredictionListSchema = t.Array(PredictionSchema)

export const PageClassificationSchema = t.Object(
  {
    PageType: t.Intersect([PredictionListSchema, t.Unknown()]),
    PageNumber: t.Intersect([PredictionListSchema, t.Unknown()]),
  },
  {
    description:
      "The class assigned to a Page object detected in an input document. Contains information regarding the predicted type/class of a document's page and the page number that the Page object was detected on.",
  },
)

export const LendingDetectionSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SelectionStatus: t.Optional(t.Intersect([SelectionStatusSchema, t.Unknown()])),
    Geometry: t.Optional(GeometrySchema),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  { description: 'The results extracted for a lending document.' },
)

export const LendingDetectionListSchema = t.Array(LendingDetectionSchema)

export const LendingFieldSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyDetection: t.Optional(LendingDetectionSchema),
    ValueDetections: t.Optional(t.Intersect([LendingDetectionListSchema, t.Unknown()])),
  },
  {
    description:
      'Holds the normalized key-value pairs returned by AnalyzeDocument, including the document type, detected text, and geometry.',
  },
)

export const LendingFieldListSchema = t.Array(LendingFieldSchema)

export const SignatureDetectionSchema = t.Object(
  {
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Geometry: t.Optional(GeometrySchema),
  },
  { description: 'Information regarding a detected signature on a page.' },
)

export const SignatureDetectionListSchema = t.Array(SignatureDetectionSchema)

export const LendingDocumentSchema = t.Object(
  {
    LendingFields: t.Optional(t.Intersect([LendingFieldListSchema, t.Unknown()])),
    SignatureDetections: t.Optional(t.Intersect([SignatureDetectionListSchema, t.Unknown()])),
  },
  { description: 'Holds the structured data returned by AnalyzeDocument for lending documents.' },
)

export const ExtractionSchema = t.Object(
  {
    LendingDocument: t.Optional(t.Intersect([LendingDocumentSchema, t.Unknown()])),
    ExpenseDocument: t.Optional(ExpenseDocumentSchema),
    IdentityDocument: t.Optional(IdentityDocumentSchema),
  },
  {
    description:
      'Contains information extracted by an analysis operation after using StartLendingAnalysis.',
  },
)

export const ExtractionListSchema = t.Array(ExtractionSchema)

export const LendingResultSchema = t.Object(
  {
    Page: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    PageClassification: t.Optional(t.Intersect([PageClassificationSchema, t.Unknown()])),
    Extractions: t.Optional(t.Intersect([ExtractionListSchema, t.Unknown()])),
  },
  {
    description: 'Contains the detections for each page analyzed through the Analyze Lending API.',
  },
)

export const LendingResultListSchema = t.Array(LendingResultSchema)

export const GetLendingAnalysisResponseSchema = t.Object({
  DocumentMetadata: t.Optional(DocumentMetadataSchema),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Results: t.Optional(t.Intersect([LendingResultListSchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  AnalyzeLendingModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetLendingAnalysisRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetLendingAnalysisRequest' },
)

export const PageListSchema = t.Array(UIntegerSchema)

export const SplitDocumentSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    Pages: t.Optional(t.Intersect([PageListSchema, t.Unknown()])),
  },
  {
    description: 'Contains information about the pages of a document, defined by logical boundary.',
  },
)

export const SplitDocumentListSchema = t.Array(SplitDocumentSchema)

export const DetectedSignatureSchema = t.Object(
  { Page: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])) },
  { description: 'A structure that holds information regarding a detected signature on a page.' },
)

export const DetectedSignatureListSchema = t.Array(DetectedSignatureSchema)

export const UndetectedSignatureSchema = t.Object(
  { Page: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])) },
  {
    description:
      'A structure containing information about an undetected signature on a page where it was expected but not found.',
  },
)

export const UndetectedSignatureListSchema = t.Array(UndetectedSignatureSchema)

export const DocumentGroupSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SplitDocuments: t.Optional(t.Intersect([SplitDocumentListSchema, t.Unknown()])),
    DetectedSignatures: t.Optional(t.Intersect([DetectedSignatureListSchema, t.Unknown()])),
    UndetectedSignatures: t.Optional(t.Intersect([UndetectedSignatureListSchema, t.Unknown()])),
  },
  { description: 'Summary information about documents grouped by the same document type.' },
)

export const DocumentGroupListSchema = t.Array(DocumentGroupSchema)

export const UndetectedDocumentTypeListSchema = t.Array(NonEmptyStringSchema)

export const LendingSummarySchema = t.Object(
  {
    DocumentGroups: t.Optional(t.Intersect([DocumentGroupListSchema, t.Unknown()])),
    UndetectedDocumentTypes: t.Optional(
      t.Intersect([UndetectedDocumentTypeListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information regarding DocumentGroups and UndetectedDocumentTypes.' },
)

export const GetLendingAnalysisSummaryResponseSchema = t.Object({
  DocumentMetadata: t.Optional(DocumentMetadataSchema),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  Summary: t.Optional(t.Intersect([LendingSummarySchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  AnalyzeLendingModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetLendingAnalysisSummaryRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'GetLendingAnalysisSummaryRequest' },
)

export const StartDocumentAnalysisResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const DocumentLocationSchema = t.Object(
  { S3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])) },
  {
    description:
      "<p>The Amazon S3 bucket that contains the document to be processed. It's used by asynchronous operations.</p> <p>The input document can be an image file in JPEG or PNG format. It can also be a file in PDF format.</p>",
  },
)

export const ClientRequestTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export const JobTagSchema = t.String({ pattern: '[a-zA-Z0-9_.\\-:]+', minLength: 1, maxLength: 64 })

export const SNSTopicArnSchema = t.String({
  pattern: '(^arn:([a-z\\d-]+):sns:[a-zA-Z\\d-]{1,20}:\\w{12}:.+$)',
  minLength: 20,
  maxLength: 1024,
})

export const RoleArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 20,
  maxLength: 2048,
})

export const NotificationChannelSchema = t.Object(
  {
    SNSTopicArn: t.Intersect([SNSTopicArnSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  {
    description:
      'The Amazon Simple Notification Service (Amazon SNS) topic to which Amazon Textract publishes the completion status of an asynchronous document operation. ',
  },
)

export const OutputConfigSchema = t.Object(
  {
    S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    S3Prefix: t.Optional(t.Intersect([S3ObjectNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Sets whether or not your output will go to a user created bucket. Used to set the name of the bucket, and the prefix on the output file.</p> <p> <code>OutputConfig</code> is an optional parameter which lets you adjust where your output will be placed. By default, Amazon Textract will store the results internally and can only be accessed by the Get API operations. With <code>OutputConfig</code> enabled, you can set the name of the bucket the output will be sent to the file prefix of the results where you can download your results. Additionally, you can set the <code>KMSKeyID</code> parameter to a customer master key (CMK) to encrypt your output. Without this parameter set Amazon Textract will encrypt server-side using the AWS managed CMK for Amazon S3.</p> <p>Decryption of Customer Content is necessary for processing of the documents by Amazon Textract. If your account is opted out under an AI services opt out policy then all unencrypted Customer Content is immediately and permanently deleted after the Customer Content has been processed by the service. No copy of of the output is retained by Amazon Textract. For information about how to opt out, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html"> Managing AI services opt-out policy. </a> </p> <p>For more information on data privacy, see the <a href="https://aws.amazon.com/compliance/data-privacy-faq/">Data Privacy FAQ</a>.</p>',
  },
)

export const KMSKeyIdSchema = t.String({
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export const StartDocumentAnalysisRequestSchema = t.Object(
  {
    DocumentLocation: t.Intersect([DocumentLocationSchema, t.Unknown()]),
    FeatureTypes: t.Intersect([FeatureTypesSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    OutputConfig: t.Optional(t.Intersect([OutputConfigSchema, t.Unknown()])),
    KMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
    QueriesConfig: t.Optional(QueriesConfigSchema),
  },
  { title: 'StartDocumentAnalysisRequest' },
)

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const StartDocumentTextDetectionResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartDocumentTextDetectionRequestSchema = t.Object(
  {
    DocumentLocation: t.Intersect([DocumentLocationSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    OutputConfig: t.Optional(t.Intersect([OutputConfigSchema, t.Unknown()])),
    KMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
  },
  { title: 'StartDocumentTextDetectionRequest' },
)

export const StartExpenseAnalysisResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartExpenseAnalysisRequestSchema = t.Object(
  {
    DocumentLocation: t.Intersect([DocumentLocationSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    OutputConfig: t.Optional(t.Intersect([OutputConfigSchema, t.Unknown()])),
    KMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
  },
  { title: 'StartExpenseAnalysisRequest' },
)

export const StartLendingAnalysisResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartLendingAnalysisRequestSchema = t.Object(
  {
    DocumentLocation: DocumentLocationSchema,
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
    NotificationChannel: t.Optional(NotificationChannelSchema),
    OutputConfig: t.Optional(OutputConfigSchema),
    KMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
  },
  { title: 'StartLendingAnalysisRequest' },
)
