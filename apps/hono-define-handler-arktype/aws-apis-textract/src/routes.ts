import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UIntegerSchema = type('number.integer >= 0')

export type UInteger = typeof UIntegerSchema.infer

export const DocumentMetadataSchema = type({
  'Pages?': type(UIntegerSchema).and(
    type('unknown').describe('The number of pages that are detected in the document.'),
  ),
}).describe('Information about the input document.')

export type DocumentMetadata = typeof DocumentMetadataSchema.infer

export const BlockTypeSchema = type(
  "'KEY_VALUE_SET' | 'PAGE' | 'LINE' | 'WORD' | 'TABLE' | 'CELL' | 'SELECTION_ELEMENT' | 'MERGED_CELL' | 'TITLE' | 'QUERY' | 'QUERY_RESULT' | 'SIGNATURE' | 'TABLE_TITLE' | 'TABLE_FOOTER'",
)

export type BlockType = typeof BlockTypeSchema.infer

export const PercentSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(100)

export type Percent = typeof PercentSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const TextTypeSchema = type("'HANDWRITING' | 'PRINTED'")

export type TextType = typeof TextTypeSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const BoundingBoxSchema = type({
  'Width?': type(FloatSchema).and(
    type('unknown').describe(
      'The width of the bounding box as a ratio of the overall document page width.',
    ),
  ),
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
}).describe(
  '<p>The bounding box around the detected page, text, key-value pair, table, table cell, or selection element on a document page. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall document page size. For example, if the input image is 700 x 200 pixels, and the top-left coordinate of the bounding box is 350 x 50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall document page dimension. For example, if the document page size is 700 x 200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p>',
)

export type BoundingBox = typeof BoundingBoxSchema.infer

export const PointSchema = type({
  'X?': type(FloatSchema).and(
    type('unknown').describe(
      'The value of the X coordinate for a point on a <code>Polygon</code>.',
    ),
  ),
  'Y?': type(FloatSchema).and(
    type('unknown').describe(
      'The value of the Y coordinate for a point on a <code>Polygon</code>.',
    ),
  ),
}).describe(
  '<p>The X and Y coordinates of a point on a document page. The X and Y values that are returned are ratios of the overall document page size. For example, if the input document is 700 x 200 and the operation returns X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the document page.</p> <p>An array of <code>Point</code> objects, <code>Polygon</code>, is returned by <a>DetectDocumentText</a>. <code>Polygon</code> represents a fine-grained polygon around detected text. For more information, see Geometry in the Amazon Textract Developer Guide. </p>',
)

export type Point = typeof PointSchema.infer

export const PolygonSchema = type(PointSchema).array()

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
}).describe(
  'Information about where the following items are located on a document page: detected page, text, key-value pairs, tables, table cells, and selection elements.',
)

export type Geometry = typeof GeometrySchema.infer

export const NonEmptyStringSchema = type('string').and(/.*\S.*/)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const RelationshipTypeSchema = type(
  "'VALUE' | 'CHILD' | 'COMPLEX_FEATURES' | 'MERGED_CELL' | 'TITLE' | 'ANSWER' | 'TABLE' | 'TABLE_TITLE' | 'TABLE_FOOTER'",
)

export type RelationshipType = typeof RelationshipTypeSchema.infer

export const IdListSchema = type(NonEmptyStringSchema).array()

export type IdList = typeof IdListSchema.infer

export const RelationshipSchema = type({
  'Type?': type(RelationshipTypeSchema).and(
    type('unknown').describe(
      "<p>The type of relationship between the blocks in the IDs array and the current block. The following list describes the relationship types that can be returned. </p> <ul> <li> <p> <i>VALUE</i> - A list that contains the ID of the VALUE block that's associated with the KEY of a key-value pair.</p> </li> <li> <p> <i>CHILD</i> - A list of IDs that identify blocks found within the current block object. For example, WORD blocks have a CHILD relationship to the LINE block type.</p> </li> <li> <p> <i>MERGED_CELL</i> - A list of IDs that identify each of the MERGED_CELL block types in a table.</p> </li> <li> <p> <i>ANSWER</i> - A list that contains the ID of the QUERY_RESULT block that’s associated with the corresponding QUERY block. </p> </li> <li> <p> <i>TABLE</i> - A list of IDs that identify associated TABLE block types. </p> </li> <li> <p> <i>TABLE_TITLE</i> - A list that contains the ID for the TABLE_TITLE block type in a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - A list of IDs that identify the TABLE_FOOTER block types in a table. </p> </li> </ul>",
    ),
  ),
  'Ids?': type(IdListSchema).and(
    type('unknown').describe(
      'An array of IDs for related blocks. You can get the type of the relationship from the <code>Type</code> element.',
    ),
  ),
}).describe(
  '<p>Information about how blocks are related to each other. A <code>Block</code> object contains 0 or more <code>Relation</code> objects in a list, <code>Relationships</code>. For more information, see <a>Block</a>.</p> <p>The <code>Type</code> element provides the type of the relationship for all blocks in the <code>IDs</code> array. </p>',
)

export type Relationship = typeof RelationshipSchema.infer

export const RelationshipListSchema = type(RelationshipSchema).array()

export type RelationshipList = typeof RelationshipListSchema.infer

export const EntityTypeSchema = type(
  "'KEY' | 'VALUE' | 'COLUMN_HEADER' | 'TABLE_TITLE' | 'TABLE_FOOTER' | 'TABLE_SECTION_TITLE' | 'TABLE_SUMMARY' | 'STRUCTURED_TABLE' | 'SEMI_STRUCTURED_TABLE'",
)

export type EntityType = typeof EntityTypeSchema.infer

export const EntityTypesSchema = type(EntityTypeSchema).array()

export type EntityTypes = typeof EntityTypesSchema.infer

export const SelectionStatusSchema = type("'SELECTED' | 'NOT_SELECTED'")

export type SelectionStatus = typeof SelectionStatusSchema.infer

export const QueryInputSchema = type('string')
  .and(/^[a-zA-Z0-9\s!"\#\$%'&\(\)\*\+\,\-\.\/:;=\?@\[\\\]\^_`\{\|\}~><]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type QueryInput = typeof QueryInputSchema.infer

export const QueryPageSchema = type('string')
  .and(/^[0-9\*\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))

export type QueryPage = typeof QueryPageSchema.infer

export const QueryPagesSchema = type(type(QueryPageSchema).array()).and(type('unknown[] >= 1'))

export type QueryPages = typeof QueryPagesSchema.infer

export const QuerySchema = type({
  Text: type(QueryInputSchema).and(
    type('unknown').describe(
      'Question that Amazon Textract will apply to the document. An example would be "What is the customer\'s SSN?"',
    ),
  ),
  'Alias?': type(QueryInputSchema).and(
    type('unknown').describe('Alias attached to the query, for ease of location.'),
  ),
  'Pages?': type(QueryPagesSchema).and(
    type('unknown').describe(
      '<p>Pages is a parameter that the user inputs to specify which pages to apply a query to. The following is a list of rules for using this parameter.</p> <ul> <li> <p>If a page is not specified, it is set to <code>["1"]</code> by default.</p> </li> <li> <p>The following characters are allowed in the parameter\'s string: <code>0 1 2 3 4 5 6 7 8 9 - *</code>. No whitespace is allowed.</p> </li> <li> <p>When using * to indicate all pages, it must be the only element in the list.</p> </li> <li> <p>You can use page intervals, such as <code>[“1-3”, “1-1”, “4-*”]</code>. Where <code>*</code> indicates last page of document.</p> </li> <li> <p>Specified pages must be greater than 0 and less than or equal to the number of pages in the document.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Each query contains the question you want to ask in the Text and the alias you want to associate.',
)

export type Query = typeof QuerySchema.infer

export const BlockSchema = type({
  'BlockType?': type(BlockTypeSchema).and(
    type('unknown').describe(
      "<p>The type of text item that's recognized. In operations for text detection, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of the LINE <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>WORD</i> - A word detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> </ul> <p>In text analysis operations, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of child <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>KEY_VALUE_SET</i> - Stores the KEY and VALUE <code>Block</code> objects for linked text that's detected on a document page. Use the <code>EntityType</code> field to determine if a KEY_VALUE_SET object is a KEY <code>Block</code> object or a VALUE <code>Block</code> object. </p> </li> <li> <p> <i>WORD</i> - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> <li> <p> <i>TABLE</i> - A table that's detected on a document page. A table is grid-based information with two or more rows or columns, with a cell span of one row and one column each. </p> </li> <li> <p> <i>TABLE_TITLE</i> - The title of a table. A title is typically a line of text above or below a table, or embedded as the first row of a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - The footer associated with a table. A footer is typically a line or lines of text below a table or embedded as the last row of a table. </p> </li> <li> <p> <i>CELL</i> - A cell within a detected table. The cell is the parent of the block that contains the text in the cell.</p> </li> <li> <p> <i>MERGED_CELL</i> - A cell in a table whose content spans more than one row or column. The <code>Relationships</code> array for this cell contain data from individual cells.</p> </li> <li> <p> <i>SELECTION_ELEMENT</i> - A selection element such as an option button (radio button) or a check box that's detected on a document page. Use the value of <code>SelectionStatus</code> to determine the status of the selection element.</p> </li> <li> <p> <i>SIGNATURE</i> - The location and confidene score of a signature detected on a document page. Can be returned as part of a Key-Value pair or a detected cell.</p> </li> <li> <p> <i>QUERY</i> - A question asked during the call of AnalyzeDocument. Contains an alias and an ID that attaches it to its answer.</p> </li> <li> <p> <i>QUERY_RESULT</i> - A response to a question asked during the call of analyze document. Comes with an alias and ID for ease of locating in a response. Also contains location and confidence score.</p> </li> </ul>",
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence score that Amazon Textract has in the accuracy of the recognized text and the accuracy of the geometry points around the recognized text.',
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe("The word or line of text that's recognized by Amazon Textract. "),
  ),
  'TextType?': type(TextTypeSchema).and(
    type('unknown').describe(
      'The kind of text that Amazon Textract has detected. Can check for handwritten text and printed text.',
    ),
  ),
  'RowIndex?': type(UIntegerSchema).and(
    type('unknown').describe(
      "The row in which a table cell is located. The first row position is 1. <code>RowIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
    ),
  ),
  'ColumnIndex?': type(UIntegerSchema).and(
    type('unknown').describe(
      "The column in which a table cell appears. The first column position is 1. <code>ColumnIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
    ),
  ),
  'RowSpan?': type(UIntegerSchema).and(
    type('unknown').describe(
      "The number of rows that a table cell spans. <code>RowSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
    ),
  ),
  'ColumnSpan?': type(UIntegerSchema).and(
    type('unknown').describe(
      "The number of columns that a table cell spans. <code>ColumnSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>. ",
    ),
  ),
  'Geometry?': type(GeometrySchema).and(
    type('unknown').describe(
      'The location of the recognized text on the image. It includes an axis-aligned, coarse bounding box that surrounds the text, and a finer-grain polygon for more accurate spatial information. ',
    ),
  ),
  'Id?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The identifier for the recognized text. The identifier is only unique for a single operation. ',
    ),
  ),
  'Relationships?': type(RelationshipListSchema).and(
    type('unknown').describe(
      "A list of relationship objects that describe how blocks are related to each other. For example, a LINE block object contains a CHILD relationship type with the WORD blocks that make up the line of text. There aren't Relationship objects in the list for relationships that don't exist, such as when the current block has no child blocks.",
    ),
  ),
  'EntityTypes?': type(EntityTypesSchema).and(
    type('unknown').describe(
      "<p>The type of entity. </p> <p>The following entity types can be returned by FORMS analysis:</p> <ul> <li> <p> <i>KEY</i> - An identifier for a field on the document.</p> </li> <li> <p> <i>VALUE</i> - The field text.</p> </li> </ul> <p>The following entity types can be returned by TABLES analysis:</p> <ul> <li> <p> <i>COLUMN_HEADER</i> - Identifies a cell that is a header of a column. </p> </li> <li> <p> <i>TABLE_TITLE</i> - Identifies a cell that is a title within the table. </p> </li> <li> <p> <i>TABLE_SECTION_TITLE</i> - Identifies a cell that is a title of a section within a table. A section title is a cell that typically spans an entire row above a section. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - Identifies a cell that is a footer of a table. </p> </li> <li> <p> <i>TABLE_SUMMARY</i> - Identifies a summary cell of a table. A summary cell can be a row of a table or an additional, smaller table that contains summary information for another table. </p> </li> <li> <p> <i>STRUCTURED_TABLE </i> - Identifies a table with column headers where the content of each row corresponds to the headers. </p> </li> <li> <p> <i>SEMI_STRUCTURED_TABLE</i> - Identifies a non-structured table. </p> </li> </ul> <p> <code>EntityTypes</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.</p>",
    ),
  ),
  'SelectionStatus?': type(SelectionStatusSchema).and(
    type('unknown').describe(
      'The selection status of a selection element, such as an option button or check box. ',
    ),
  ),
  'Page?': type(UIntegerSchema).and(
    type('unknown').describe(
      'The page on which a block was detected. <code>Page</code> is returned by synchronous and asynchronous operations. Page values greater than 1 are only returned for multipage documents that are in PDF or TIFF format. A scanned image (JPEG/PNG) provided to an asynchronous operation, even if it contains multiple document pages, is considered a single-page document. This means that for scanned images the value of <code>Page</code> is always 1. Synchronous operations will also return a <code>Page</code> value of 1 because every input document is considered to be a single-page document.',
    ),
  ),
  'Query?': type(QuerySchema).and(type('unknown').describe('<p/>')),
}).describe(
  '<p>A <code>Block</code> represents items that are recognized in a document within a group of pixels close to each other. The information returned in a <code>Block</code> object depends on the type of operation. In text detection for documents (for example <a>DetectDocumentText</a>), you get information about the detected words and lines of text. In text analysis (for example <a>AnalyzeDocument</a>), you can also get information about the fields, tables, and selection elements that are detected in the document.</p> <p>An array of <code>Block</code> objects is returned by both synchronous and asynchronous operations. In synchronous operations, such as <a>DetectDocumentText</a>, the array of <code>Block</code> objects is the entire set of results. In asynchronous operations, such as <a>GetDocumentAnalysis</a>, the array is returned over one or more responses.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/how-it-works.html">How Amazon Textract Works</a>.</p>',
)

export type Block = typeof BlockSchema.infer

export const BlockListSchema = type(BlockSchema).array()

export type BlockList = typeof BlockListSchema.infer

export const HumanLoopArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type HumanLoopArn = typeof HumanLoopArnSchema.infer

export const HumanLoopActivationReasonSchema = type('string')

export type HumanLoopActivationReason = typeof HumanLoopActivationReasonSchema.infer

export const HumanLoopActivationReasonsSchema = type(
  type(HumanLoopActivationReasonSchema).array(),
).and(type('unknown[] >= 1'))

export type HumanLoopActivationReasons = typeof HumanLoopActivationReasonsSchema.infer

export const HumanLoopActivationConditionsEvaluationResultsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'),
)

export type HumanLoopActivationConditionsEvaluationResults =
  typeof HumanLoopActivationConditionsEvaluationResultsSchema.infer

export const HumanLoopActivationOutputSchema = type({
  'HumanLoopArn?': type(HumanLoopArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the HumanLoop created.'),
  ),
  'HumanLoopActivationReasons?': type(HumanLoopActivationReasonsSchema).and(
    type('unknown').describe('Shows if and why human review was needed.'),
  ),
  'HumanLoopActivationConditionsEvaluationResults?': type(
    HumanLoopActivationConditionsEvaluationResultsSchema,
  ).and(
    type('unknown').describe(
      'Shows the result of condition evaluations, including those conditions which activated a human review.',
    ),
  ),
}).describe(
  'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
)

export type HumanLoopActivationOutput = typeof HumanLoopActivationOutputSchema.infer

export const AnalyzeDocumentResponseSchema = type({
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe(
      'Metadata about the analyzed document. An example is the number of pages.',
    ),
  ),
  'Blocks?': type(BlockListSchema).and(
    type('unknown').describe(
      'The items that are detected and analyzed by <code>AnalyzeDocument</code>.',
    ),
  ),
  'HumanLoopActivationOutput?': type(HumanLoopActivationOutputSchema).and(
    type('unknown').describe('Shows the results of the human in the loop evaluation.'),
  ),
  'AnalyzeDocumentModelVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the model used to analyze the document.'),
  ),
})

export type AnalyzeDocumentResponse = typeof AnalyzeDocumentResponseSchema.infer

export const ImageBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10485760 || ctx.mustBe('at most 10485760 characters'))

export type ImageBlob = typeof ImageBlobSchema.infer

export const S3BucketSchema = type('string')
  .and(/[0-9A-Za-z\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3ObjectNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectName = typeof S3ObjectNameSchema.infer

export const S3ObjectVersionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectVersion = typeof S3ObjectVersionSchema.infer

export const S3ObjectSchema = type({
  'Bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket. Note that the # character is not valid in the file name.',
    ),
  ),
  'Name?': type(S3ObjectNameSchema).and(
    type('unknown').describe(
      'The file name of the input document. Synchronous operations can use image files that are in JPEG or PNG format. Asynchronous operations also support PDF and TIFF format files.',
    ),
  ),
  'Version?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'If the bucket has versioning enabled, you can specify the object version. ',
    ),
  ),
}).describe(
  '<p>The S3 bucket name and file name that identifies the document.</p> <p>The AWS Region for the S3 bucket that contains the document must match the Region that you use for Amazon Textract operations.</p> <p>For Amazon Textract to process a file in an S3 bucket, the user must have permission to access the S3 bucket and file. </p>',
)

export type S3Object = typeof S3ObjectSchema.infer

export const DocumentSchema = type({
  'Bytes?': type(ImageBlobSchema).and(
    type('unknown').describe(
      "<p>A blob of base64-encoded document bytes. The maximum size of a document that's provided in a blob of bytes is 5 MB. The document bytes must be in PNG or JPEG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. </p>",
    ),
  ),
  'S3Object?': type(S3ObjectSchema).and(
    type('unknown').describe(
      "Identifies an S3 object as the document source. The maximum size of a document that's stored in an S3 bucket is 5 MB.",
    ),
  ),
}).describe(
  "<p>The input document, either as bytes or as an S3 object.</p> <p>You pass image bytes to an Amazon Textract API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass a document loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64 encoded. Your code might not need to encode document file bytes if you're using an AWS SDK to call Amazon Textract API operations. </p> <p>You pass images stored in an S3 bucket to an Amazon Textract API operation by using the <code>S3Object</code> property. Documents stored in an S3 bucket don't need to be base64 encoded.</p> <p>The AWS Region for the S3 bucket that contains the S3 object must match the AWS Region that you use for Amazon Textract operations.</p> <p>If you use the AWS CLI to call Amazon Textract operations, passing image bytes using the Bytes property isn't supported. You must first upload the document to an Amazon S3 bucket, and then call the operation using the S3Object property.</p> <p>For Amazon Textract to process an S3 object, the user must have permission to access the S3 object. </p>",
)

export type Document = typeof DocumentSchema.infer

export const FeatureTypeSchema = type("'TABLES' | 'FORMS' | 'QUERIES' | 'SIGNATURES'")

export type FeatureType = typeof FeatureTypeSchema.infer

export const FeatureTypesSchema = type(FeatureTypeSchema).array()

export type FeatureTypes = typeof FeatureTypesSchema.infer

export const HumanLoopNameSchema = type('string')
  .and(/^[a-z0-9](-*[a-z0-9])*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type HumanLoopName = typeof HumanLoopNameSchema.infer

export const FlowDefinitionArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type FlowDefinitionArn = typeof FlowDefinitionArnSchema.infer

export const ContentClassifierSchema = type(
  "'FreeOfPersonallyIdentifiableInformation' | 'FreeOfAdultContent'",
)

export type ContentClassifier = typeof ContentClassifierSchema.infer

export const ContentClassifiersSchema = type(type(ContentClassifierSchema).array()).and(
  type('unknown[] <= 256'),
)

export type ContentClassifiers = typeof ContentClassifiersSchema.infer

export const HumanLoopDataAttributesSchema = type({
  'ContentClassifiers?': type(ContentClassifiersSchema).and(
    type('unknown').describe(
      'Sets whether the input image is free of personally identifiable information or adult content.',
    ),
  ),
}).describe(
  'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information and adult content. ',
)

export type HumanLoopDataAttributes = typeof HumanLoopDataAttributesSchema.infer

export const HumanLoopConfigSchema = type({
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe(
      'The name of the human workflow used for this image. This should be kept unique within a region.',
    ),
  ),
  FlowDefinitionArn: type(FlowDefinitionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow definition.'),
  ),
  'DataAttributes?': type(HumanLoopDataAttributesSchema).and(
    type('unknown').describe('Sets attributes of the input data.'),
  ),
}).describe(
  'Sets up the human review workflow the document will be sent to if one of the conditions is met. You can also set certain attributes of the image before review. ',
)

export type HumanLoopConfig = typeof HumanLoopConfigSchema.infer

export const QueriesSchema = type(type(QuerySchema).array()).and(type('unknown[] >= 1'))

export type Queries = typeof QueriesSchema.infer

export const QueriesConfigSchema = type({
  Queries: type(QueriesSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type QueriesConfig = typeof QueriesConfigSchema.infer

export const AnalyzeDocumentRequestSchema = type({
  Document: type(DocumentSchema).and(
    type('unknown').describe(
      "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG, PNG, PDF, or TIFF format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
    ),
  ),
  FeatureTypes: type(FeatureTypesSchema).and(
    type('unknown').describe(
      "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. Add SIGNATURES to return the locations of detected signatures. To perform both forms and table analysis, add TABLES and FORMS to <code>FeatureTypes</code>. To detect signatures within form data and table data, add SIGNATURES to either TABLES or FORMS. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
    ),
  ),
  'HumanLoopConfig?': type(HumanLoopConfigSchema).and(
    type('unknown').describe(
      'Sets the configuration for the human in the loop workflow for analyzing documents.',
    ),
  ),
  'QueriesConfig?': type(QueriesConfigSchema).and(
    type('unknown').describe(
      'Contains Queries and the alias for those Queries, as determined by the input. ',
    ),
  ),
})

export type AnalyzeDocumentRequest = typeof AnalyzeDocumentRequestSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const InvalidS3ObjectExceptionSchema = type('unknown')

export type InvalidS3ObjectException = typeof InvalidS3ObjectExceptionSchema.infer

export const UnsupportedDocumentExceptionSchema = type('unknown')

export type UnsupportedDocumentException = typeof UnsupportedDocumentExceptionSchema.infer

export const DocumentTooLargeExceptionSchema = type('unknown')

export type DocumentTooLargeException = typeof DocumentTooLargeExceptionSchema.infer

export const BadDocumentExceptionSchema = type('unknown')

export type BadDocumentException = typeof BadDocumentExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ProvisionedThroughputExceededExceptionSchema = type('unknown')

export type ProvisionedThroughputExceededException =
  typeof ProvisionedThroughputExceededExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const HumanLoopQuotaExceededExceptionSchema = type('unknown')

export type HumanLoopQuotaExceededException = typeof HumanLoopQuotaExceededExceptionSchema.infer

export const ExpenseTypeSchema = type({
  'Text?': type(StringSchema).and(
    type('unknown').describe('The word or line of text detected by Amazon Textract.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('The confidence of accuracy, as a percentage.'),
  ),
}).describe('An object used to store information about the Type detected by Amazon Textract.')

export type ExpenseType = typeof ExpenseTypeSchema.infer

export const ExpenseDetectionSchema = type({
  'Text?': type(StringSchema).and(
    type('unknown').describe('The word or line of text recognized by Amazon Textract'),
  ),
  'Geometry?': GeometrySchema,
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('The confidence in detection, as a percentage'),
  ),
}).describe(
  'An object used to store information about the Value or Label detected by Amazon Textract.',
)

export type ExpenseDetection = typeof ExpenseDetectionSchema.infer

export const ExpenseCurrencySchema = type({
  'Code?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Currency code for detected currency. the current supported codes are:</p> <ul> <li> <p>USD</p> </li> <li> <p>EUR</p> </li> <li> <p>GBP</p> </li> <li> <p>CAD</p> </li> <li> <p>INR</p> </li> <li> <p>JPY</p> </li> <li> <p>CHF</p> </li> <li> <p>AUD</p> </li> <li> <p>CNY</p> </li> <li> <p>BZR</p> </li> <li> <p>SEK</p> </li> <li> <p>HKD</p> </li> </ul>',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Percentage confideence in the detected currency.'),
  ),
}).describe('Returns the kind of currency detected.')

export type ExpenseCurrency = typeof ExpenseCurrencySchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const ExpenseGroupPropertySchema = type({
  'Types?': type(StringListSchema).and(
    type('unknown').describe('Informs you on whether the expense group is a name or an address.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'Provides a group Id number, which will be the same for each in the group.',
    ),
  ),
}).describe(
  'Shows the group that a certain key belongs to. This helps differentiate between names and addresses for different organizations, that can be hard to determine via JSON response.',
)

export type ExpenseGroupProperty = typeof ExpenseGroupPropertySchema.infer

export const ExpenseGroupPropertyListSchema = type(ExpenseGroupPropertySchema).array()

export type ExpenseGroupPropertyList = typeof ExpenseGroupPropertyListSchema.infer

export const ExpenseFieldSchema = type({
  'Type?': type(ExpenseTypeSchema).and(
    type('unknown').describe(
      'The implied label of a detected element. Present alongside LabelDetection for explicit elements.',
    ),
  ),
  'LabelDetection?': type(ExpenseDetectionSchema).and(
    type('unknown').describe('The explicitly stated label of a detected element.'),
  ),
  'ValueDetection?': type(ExpenseDetectionSchema).and(
    type('unknown').describe(
      'The value of a detected element. Present in explicit and implicit elements.',
    ),
  ),
  'PageNumber?': type(UIntegerSchema).and(
    type('unknown').describe('The page number the value was detected on.'),
  ),
  'Currency?': type(ExpenseCurrencySchema).and(
    type('unknown').describe(
      'Shows the kind of currency, both the code and confidence associated with any monatary value detected.',
    ),
  ),
  'GroupProperties?': type(ExpenseGroupPropertyListSchema).and(
    type('unknown').describe(
      "Shows which group a response object belongs to, such as whether an address line belongs to the vendor's address or the recipent's address.",
    ),
  ),
}).describe(
  'Breakdown of detected information, seperated into the catagories Type, LabelDetection, and ValueDetection',
)

export type ExpenseField = typeof ExpenseFieldSchema.infer

export const ExpenseFieldListSchema = type(ExpenseFieldSchema).array()

export type ExpenseFieldList = typeof ExpenseFieldListSchema.infer

export const LineItemFieldsSchema = type({
  'LineItemExpenseFields?': type(ExpenseFieldListSchema).and(
    type('unknown').describe(
      'ExpenseFields used to show information from detected lines on a table.',
    ),
  ),
}).describe(
  "A structure that holds information about the different lines found in a document's tables.",
)

export type LineItemFields = typeof LineItemFieldsSchema.infer

export const LineItemListSchema = type(LineItemFieldsSchema).array()

export type LineItemList = typeof LineItemListSchema.infer

export const LineItemGroupSchema = type({
  'LineItemGroupIndex?': type(UIntegerSchema).and(
    type('unknown').describe(
      'The number used to identify a specific table in a document. The first table encountered will have a LineItemGroupIndex of 1, the second 2, etc.',
    ),
  ),
  'LineItems?': type(LineItemListSchema).and(
    type('unknown').describe('The breakdown of information on a particular line of a table. '),
  ),
}).describe(
  "A grouping of tables which contain LineItems, with each table identified by the table's <code>LineItemGroupIndex</code>.",
)

export type LineItemGroup = typeof LineItemGroupSchema.infer

export const LineItemGroupListSchema = type(LineItemGroupSchema).array()

export type LineItemGroupList = typeof LineItemGroupListSchema.infer

export const ExpenseDocumentSchema = type({
  'ExpenseIndex?': type(UIntegerSchema).and(
    type('unknown').describe(
      'Denotes which invoice or receipt in the document the information is coming from. First document will be 1, the second 2, and so on.',
    ),
  ),
  'SummaryFields?': type(ExpenseFieldListSchema).and(
    type('unknown').describe('Any information found outside of a table by Amazon Textract.'),
  ),
  'LineItemGroups?': type(LineItemGroupListSchema).and(
    type('unknown').describe(
      'Information detected on each table of a document, seperated into <code>LineItems</code>.',
    ),
  ),
  'Blocks?': type(BlockListSchema).and(
    type('unknown').describe(
      'This is a block object, the same as reported when DetectDocumentText is run on a document. It provides word level recognition of text.',
    ),
  ),
}).describe('The structure holding all the information returned by AnalyzeExpense')

export type ExpenseDocument = typeof ExpenseDocumentSchema.infer

export const ExpenseDocumentListSchema = type(ExpenseDocumentSchema).array()

export type ExpenseDocumentList = typeof ExpenseDocumentListSchema.infer

export const AnalyzeExpenseResponseSchema = type({
  'DocumentMetadata?': DocumentMetadataSchema,
  'ExpenseDocuments?': type(ExpenseDocumentListSchema).and(
    type('unknown').describe('The expenses detected by Amazon Textract.'),
  ),
})

export type AnalyzeExpenseResponse = typeof AnalyzeExpenseResponseSchema.infer

export const AnalyzeExpenseRequestSchema = type({ Document: DocumentSchema })

export type AnalyzeExpenseRequest = typeof AnalyzeExpenseRequestSchema.infer

export const ValueTypeSchema = type("'DATE'")

export type ValueType = typeof ValueTypeSchema.infer

export const NormalizedValueSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the date, written as Year-Month-DayTHour:Minute:Second.',
    ),
  ),
  'ValueType?': type(ValueTypeSchema).and(
    type('unknown').describe('The normalized type of the value detected. In this case, DATE.'),
  ),
}).describe(
  'Contains information relating to dates in a document, including the type of value, and the value.',
)

export type NormalizedValue = typeof NormalizedValueSchema.infer

export const AnalyzeIDDetectionsSchema = type({
  Text: type(StringSchema).and(
    type('unknown').describe('Text of either the normalized field or value associated with it.'),
  ),
  'NormalizedValue?': type(NormalizedValueSchema).and(
    type('unknown').describe(
      'Only returned for dates, returns the type of value detected and the date written in a more machine readable way.',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('The confidence score of the detected text.'),
  ),
}).describe('Used to contain the information detected by an AnalyzeID operation.')

export type AnalyzeIDDetections = typeof AnalyzeIDDetectionsSchema.infer

export const IdentityDocumentFieldSchema = type({
  'Type?': AnalyzeIDDetectionsSchema,
  'ValueDetection?': AnalyzeIDDetectionsSchema,
}).describe(
  'Structure containing both the normalized type of the extracted information and the text associated with it. These are extracted as Type and Value respectively.',
)

export type IdentityDocumentField = typeof IdentityDocumentFieldSchema.infer

export const IdentityDocumentFieldListSchema = type(IdentityDocumentFieldSchema).array()

export type IdentityDocumentFieldList = typeof IdentityDocumentFieldListSchema.infer

export const IdentityDocumentSchema = type({
  'DocumentIndex?': type(UIntegerSchema).and(
    type('unknown').describe(
      'Denotes the placement of a document in the IdentityDocument list. The first document is marked 1, the second 2 and so on.',
    ),
  ),
  'IdentityDocumentFields?': type(IdentityDocumentFieldListSchema).and(
    type('unknown').describe(
      'The structure used to record information extracted from identity documents. Contains both normalized field and value of the extracted text.',
    ),
  ),
  'Blocks?': type(BlockListSchema).and(
    type('unknown').describe('Individual word recognition, as returned by document detection.'),
  ),
}).describe('The structure that lists each document processed in an AnalyzeID operation.')

export type IdentityDocument = typeof IdentityDocumentSchema.infer

export const IdentityDocumentListSchema = type(IdentityDocumentSchema).array()

export type IdentityDocumentList = typeof IdentityDocumentListSchema.infer

export const AnalyzeIDResponseSchema = type({
  'IdentityDocuments?': type(IdentityDocumentListSchema).and(
    type('unknown').describe(
      'The list of documents processed by AnalyzeID. Includes a number denoting their place in the list and the response structure for the document.',
    ),
  ),
  'DocumentMetadata?': DocumentMetadataSchema,
  'AnalyzeIDModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the AnalyzeIdentity API being used to process documents.',
    ),
  ),
})

export type AnalyzeIDResponse = typeof AnalyzeIDResponseSchema.infer

export const DocumentPagesSchema = type(type(DocumentSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type DocumentPages = typeof DocumentPagesSchema.infer

export const AnalyzeIDRequestSchema = type({
  DocumentPages: type(DocumentPagesSchema).and(
    type('unknown').describe('The document being passed to AnalyzeID.'),
  ),
})

export type AnalyzeIDRequest = typeof AnalyzeIDRequestSchema.infer

export const DetectDocumentTextResponseSchema = type({
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe(
      'Metadata about the document. It contains the number of pages that are detected in the document.',
    ),
  ),
  'Blocks?': type(BlockListSchema).and(
    type('unknown').describe(
      "An array of <code>Block</code> objects that contain the text that's detected in the document.",
    ),
  ),
  'DetectDocumentTextModelVersion?': type(StringSchema).and(type('unknown').describe('<p/>')),
})

export type DetectDocumentTextResponse = typeof DetectDocumentTextResponseSchema.infer

export const DetectDocumentTextRequestSchema = type({
  Document: type(DocumentSchema).and(
    type('unknown').describe(
      "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG or PNG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
    ),
  ),
})

export type DetectDocumentTextRequest = typeof DetectDocumentTextRequestSchema.infer

export const JobStatusSchema = type("'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'PARTIAL_SUCCESS'")

export type JobStatus = typeof JobStatusSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const PagesSchema = type(UIntegerSchema).array()

export type Pages = typeof PagesSchema.infer

export const WarningSchema = type({
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The error code for the warning.'),
  ),
  'Pages?': type(PagesSchema).and(
    type('unknown').describe('A list of the pages that the warning applies to.'),
  ),
}).describe(
  'A warning about an issue that occurred during asynchronous text analysis (<a>StartDocumentAnalysis</a>) or asynchronous document text detection (<a>StartDocumentTextDetection</a>). ',
)

export type Warning = typeof WarningSchema.infer

export const WarningsSchema = type(WarningSchema).array()

export type Warnings = typeof WarningsSchema.infer

export const StatusMessageSchema = type('string')

export type StatusMessage = typeof StatusMessageSchema.infer

export const GetDocumentAnalysisResponseSchema = type({
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe(
      'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The current status of the text detection job.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text detection results.',
    ),
  ),
  'Blocks?': type(BlockListSchema).and(
    type('unknown').describe('The results of the text-analysis operation.'),
  ),
  'Warnings?': type(WarningsSchema).and(
    type('unknown').describe(
      'A list of warnings that occurred during the document-analysis operation.',
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'Returns if the detection job could not be completed. Contains explanation for what error occured.',
    ),
  ),
  'AnalyzeDocumentModelVersion?': type(StringSchema).and(type('unknown').describe('<p/>')),
})

export type GetDocumentAnalysisResponse = typeof GetDocumentAnalysisResponseSchema.infer

export const JobIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type JobId = typeof JobIdSchema.infer

export const MaxResultsSchema = type('number.integer >= 1')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetDocumentAnalysisRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the text-detection job. The <code>JobId</code> is returned from <code>StartDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value that you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
    ),
  ),
})

export type GetDocumentAnalysisRequest = typeof GetDocumentAnalysisRequestSchema.infer

export const InvalidJobIdExceptionSchema = type('unknown')

export type InvalidJobIdException = typeof InvalidJobIdExceptionSchema.infer

export const InvalidKMSKeyExceptionSchema = type('unknown')

export type InvalidKMSKeyException = typeof InvalidKMSKeyExceptionSchema.infer

export const GetDocumentTextDetectionResponseSchema = type({
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe(
      'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The current status of the text detection job.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
    ),
  ),
  'Blocks?': type(BlockListSchema).and(
    type('unknown').describe('The results of the text-detection operation.'),
  ),
  'Warnings?': type(WarningsSchema).and(
    type('unknown').describe(
      'A list of warnings that occurred during the text-detection operation for the document.',
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
    ),
  ),
  'DetectDocumentTextModelVersion?': type(StringSchema).and(type('unknown').describe('<p/>')),
})

export type GetDocumentTextDetectionResponse = typeof GetDocumentTextDetectionResponseSchema.infer

export const GetDocumentTextDetectionRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
    ),
  ),
})

export type GetDocumentTextDetectionRequest = typeof GetDocumentTextDetectionRequestSchema.infer

export const GetExpenseAnalysisResponseSchema = type({
  'DocumentMetadata?': type(DocumentMetadataSchema).and(
    type('unknown').describe(
      'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract operation.',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The current status of the text detection job.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
    ),
  ),
  'ExpenseDocuments?': type(ExpenseDocumentListSchema).and(
    type('unknown').describe('The expenses detected by Amazon Textract.'),
  ),
  'Warnings?': type(WarningsSchema).and(
    type('unknown').describe(
      'A list of warnings that occurred during the text-detection operation for the document.',
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
    ),
  ),
  'AnalyzeExpenseModelVersion?': type(StringSchema).and(
    type('unknown').describe('The current model version of AnalyzeExpense.'),
  ),
})

export type GetExpenseAnalysisResponse = typeof GetExpenseAnalysisResponseSchema.infer

export const GetExpenseAnalysisRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value you can specify is 20. If you specify a value greater than 20, a maximum of 20 results is returned. The default value is 20.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
    ),
  ),
})

export type GetExpenseAnalysisRequest = typeof GetExpenseAnalysisRequestSchema.infer

export const PredictionSchema = type({
  'Value?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The predicted value of a detected object.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe("Amazon Textract's confidence in its predicted value."),
  ),
}).describe(
  'Contains information regarding predicted values returned by Amazon Textract operations, including the predicted value and the confidence in the predicted value.',
)

export type Prediction = typeof PredictionSchema.infer

export const PredictionListSchema = type(PredictionSchema).array()

export type PredictionList = typeof PredictionListSchema.infer

export const PageClassificationSchema = type({
  PageType: type(PredictionListSchema).and(
    type('unknown').describe(
      'The class, or document type, assigned to a detected Page object. The class, or document type, assigned to a detected Page object.',
    ),
  ),
  PageNumber: type(PredictionListSchema).and(
    type('unknown').describe(
      " The page number the value was detected on, relative to Amazon Textract's starting position.",
    ),
  ),
}).describe(
  "The class assigned to a Page object detected in an input document. Contains information regarding the predicted type/class of a document's page and the page number that the Page object was detected on.",
)

export type PageClassification = typeof PageClassificationSchema.infer

export const LendingDetectionSchema = type({
  'Text?': type(StringSchema).and(
    type('unknown').describe('The text extracted for a detected value in a lending document.'),
  ),
  'SelectionStatus?': type(SelectionStatusSchema).and(
    type('unknown').describe(
      'The selection status of a selection element, such as an option button or check box.',
    ),
  ),
  'Geometry?': GeometrySchema,
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence level for the text of a detected value in a lending document.',
    ),
  ),
}).describe('The results extracted for a lending document.')

export type LendingDetection = typeof LendingDetectionSchema.infer

export const LendingDetectionListSchema = type(LendingDetectionSchema).array()

export type LendingDetectionList = typeof LendingDetectionListSchema.infer

export const LendingFieldSchema = type({
  'Type?': type(StringSchema).and(type('unknown').describe('The type of the lending document.')),
  'KeyDetection?': LendingDetectionSchema,
  'ValueDetections?': type(LendingDetectionListSchema).and(
    type('unknown').describe('An array of LendingDetection objects.'),
  ),
}).describe(
  'Holds the normalized key-value pairs returned by AnalyzeDocument, including the document type, detected text, and geometry.',
)

export type LendingField = typeof LendingFieldSchema.infer

export const LendingFieldListSchema = type(LendingFieldSchema).array()

export type LendingFieldList = typeof LendingFieldListSchema.infer

export const SignatureDetectionSchema = type({
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence, from 0 to 100, in the predicted values for a detected signature.',
    ),
  ),
  'Geometry?': GeometrySchema,
}).describe('Information regarding a detected signature on a page.')

export type SignatureDetection = typeof SignatureDetectionSchema.infer

export const SignatureDetectionListSchema = type(SignatureDetectionSchema).array()

export type SignatureDetectionList = typeof SignatureDetectionListSchema.infer

export const LendingDocumentSchema = type({
  'LendingFields?': type(LendingFieldListSchema).and(
    type('unknown').describe('An array of LendingField objects.'),
  ),
  'SignatureDetections?': type(SignatureDetectionListSchema).and(
    type('unknown').describe('A list of signatures detected in a lending document.'),
  ),
}).describe('Holds the structured data returned by AnalyzeDocument for lending documents.')

export type LendingDocument = typeof LendingDocumentSchema.infer

export const ExtractionSchema = type({
  'LendingDocument?': type(LendingDocumentSchema).and(
    type('unknown').describe(
      'Holds the structured data returned by AnalyzeDocument for lending documents.',
    ),
  ),
  'ExpenseDocument?': ExpenseDocumentSchema,
  'IdentityDocument?': IdentityDocumentSchema,
}).describe(
  'Contains information extracted by an analysis operation after using StartLendingAnalysis.',
)

export type Extraction = typeof ExtractionSchema.infer

export const ExtractionListSchema = type(ExtractionSchema).array()

export type ExtractionList = typeof ExtractionListSchema.infer

export const LendingResultSchema = type({
  'Page?': type(UIntegerSchema).and(
    type('unknown').describe('The page number for a page, with regard to whole submission.'),
  ),
  'PageClassification?': type(PageClassificationSchema).and(
    type('unknown').describe('The classifier result for a given page.'),
  ),
  'Extractions?': type(ExtractionListSchema).and(
    type('unknown').describe(
      'An array of Extraction to hold structured data. e.g. normalized key value pairs instead of raw OCR detections .',
    ),
  ),
}).describe('Contains the detections for each page analyzed through the Analyze Lending API.')

export type LendingResult = typeof LendingResultSchema.infer

export const LendingResultListSchema = type(LendingResultSchema).array()

export type LendingResultList = typeof LendingResultListSchema.infer

export const GetLendingAnalysisResponseSchema = type({
  'DocumentMetadata?': DocumentMetadataSchema,
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(' The current status of the lending analysis job.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of lending results.',
    ),
  ),
  'Results?': type(LendingResultListSchema).and(
    type('unknown').describe(
      " Holds the information returned by one of AmazonTextract's document analysis operations for the pinstripe.",
    ),
  ),
  'Warnings?': type(WarningsSchema).and(
    type('unknown').describe(
      ' A list of warnings that occurred during the lending analysis operation. ',
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      ' Returns if the lending analysis job could not be completed. Contains explanation for what error occurred. ',
    ),
  ),
  'AnalyzeLendingModelVersion?': type(StringSchema).and(
    type('unknown').describe(' The current model version of the Analyze Lending API.'),
  ),
})

export type GetLendingAnalysisResponse = typeof GetLendingAnalysisResponseSchema.infer

export const GetLendingAnalysisRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value that you can specify is 30. If you specify a value greater than 30, a maximum of 30 results is returned. The default value is 30.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete, Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of lending results.',
    ),
  ),
})

export type GetLendingAnalysisRequest = typeof GetLendingAnalysisRequestSchema.infer

export const PageListSchema = type(UIntegerSchema).array()

export type PageList = typeof PageListSchema.infer

export const SplitDocumentSchema = type({
  'Index?': type(UIntegerSchema).and(
    type('unknown').describe(
      'The index for a given document in a DocumentGroup of a specific Type.',
    ),
  ),
  'Pages?': type(PageListSchema).and(
    type('unknown').describe(
      'An array of page numbers for a for a given document, ordered by logical boundary.',
    ),
  ),
}).describe('Contains information about the pages of a document, defined by logical boundary.')

export type SplitDocument = typeof SplitDocumentSchema.infer

export const SplitDocumentListSchema = type(SplitDocumentSchema).array()

export type SplitDocumentList = typeof SplitDocumentListSchema.infer

export const DetectedSignatureSchema = type({
  'Page?': type(UIntegerSchema).and(
    type('unknown').describe('The page a detected signature was found on.'),
  ),
}).describe('A structure that holds information regarding a detected signature on a page.')

export type DetectedSignature = typeof DetectedSignatureSchema.infer

export const DetectedSignatureListSchema = type(DetectedSignatureSchema).array()

export type DetectedSignatureList = typeof DetectedSignatureListSchema.infer

export const UndetectedSignatureSchema = type({
  'Page?': type(UIntegerSchema).and(
    type('unknown').describe('The page where a signature was expected but not found.'),
  ),
}).describe(
  'A structure containing information about an undetected signature on a page where it was expected but not found.',
)

export type UndetectedSignature = typeof UndetectedSignatureSchema.infer

export const UndetectedSignatureListSchema = type(UndetectedSignatureSchema).array()

export type UndetectedSignatureList = typeof UndetectedSignatureListSchema.infer

export const DocumentGroupSchema = type({
  'Type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of document that Amazon Textract has detected. See <a href="https://docs.aws.amazon.com/textract/latest/dg/lending-response-objects.html">Analyze Lending Response Objects</a> for a list of all types returned by Textract.',
    ),
  ),
  'SplitDocuments?': type(SplitDocumentListSchema).and(
    type('unknown').describe(
      'An array that contains information about the pages of a document, defined by logical boundary.',
    ),
  ),
  'DetectedSignatures?': type(DetectedSignatureListSchema).and(
    type('unknown').describe('A list of the detected signatures found in a document group.'),
  ),
  'UndetectedSignatures?': type(UndetectedSignatureListSchema).and(
    type('unknown').describe('A list of any expected signatures not found in a document group.'),
  ),
}).describe('Summary information about documents grouped by the same document type.')

export type DocumentGroup = typeof DocumentGroupSchema.infer

export const DocumentGroupListSchema = type(DocumentGroupSchema).array()

export type DocumentGroupList = typeof DocumentGroupListSchema.infer

export const UndetectedDocumentTypeListSchema = type(NonEmptyStringSchema).array()

export type UndetectedDocumentTypeList = typeof UndetectedDocumentTypeListSchema.infer

export const LendingSummarySchema = type({
  'DocumentGroups?': type(DocumentGroupListSchema).and(
    type('unknown').describe('Contains an array of all DocumentGroup objects.'),
  ),
  'UndetectedDocumentTypes?': type(UndetectedDocumentTypeListSchema).and(
    type('unknown').describe('UndetectedDocumentTypes.'),
  ),
}).describe('Contains information regarding DocumentGroups and UndetectedDocumentTypes.')

export type LendingSummary = typeof LendingSummarySchema.infer

export const GetLendingAnalysisSummaryResponseSchema = type({
  'DocumentMetadata?': DocumentMetadataSchema,
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(' The current status of the lending analysis job. '),
  ),
  'Summary?': type(LendingSummarySchema).and(
    type('unknown').describe(' Contains summary information for documents grouped by type.'),
  ),
  'Warnings?': type(WarningsSchema).and(
    type('unknown').describe(
      'A list of warnings that occurred during the lending analysis operation.',
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'Returns if the lending analysis could not be completed. Contains explanation for what error occurred.',
    ),
  ),
  'AnalyzeLendingModelVersion?': type(StringSchema).and(
    type('unknown').describe('The current model version of the Analyze Lending API.'),
  ),
})

export type GetLendingAnalysisSummaryResponse = typeof GetLendingAnalysisSummaryResponseSchema.infer

export const GetLendingAnalysisSummaryRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      ' A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from StartLendingAnalysis. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
})

export type GetLendingAnalysisSummaryRequest = typeof GetLendingAnalysisSummaryRequestSchema.infer

export const StartDocumentAnalysisResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the document text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
})

export type StartDocumentAnalysisResponse = typeof StartDocumentAnalysisResponseSchema.infer

export const DocumentLocationSchema = type({
  'S3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the input document.'),
  ),
}).describe(
  "<p>The Amazon S3 bucket that contains the document to be processed. It's used by asynchronous operations.</p> <p>The input document can be an image file in JPEG or PNG format. It can also be a file in PDF format.</p>",
)

export type DocumentLocation = typeof DocumentLocationSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const JobTagSchema = type('string')
  .and(/[a-zA-Z0-9_.\-:]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type JobTag = typeof JobTagSchema.infer

export const SNSTopicArnSchema = type('string')
  .and(/(^arn:([a-z\d-]+):sns:[a-zA-Z\d-]{1,20}:\w{12}:.+$)/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SNSTopicArn = typeof SNSTopicArnSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:([a-z\d-]+):iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const NotificationChannelSchema = type({
  SNSTopicArn: type(SNSTopicArnSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic that Amazon Textract posts the completion status to.',
    ),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that gives Amazon Textract publishing permissions to the Amazon SNS topic. ',
    ),
  ),
}).describe(
  'The Amazon Simple Notification Service (Amazon SNS) topic to which Amazon Textract publishes the completion status of an asynchronous document operation. ',
)

export type NotificationChannel = typeof NotificationChannelSchema.infer

export const OutputConfigSchema = type({
  S3Bucket: type(S3BucketSchema).and(
    type('unknown').describe('The name of the bucket your output will go to.'),
  ),
  'S3Prefix?': type(S3ObjectNameSchema).and(
    type('unknown').describe(
      'The prefix of the object key that the output will be saved to. When not enabled, the prefix will be “textract_output".',
    ),
  ),
}).describe(
  '<p>Sets whether or not your output will go to a user created bucket. Used to set the name of the bucket, and the prefix on the output file.</p> <p> <code>OutputConfig</code> is an optional parameter which lets you adjust where your output will be placed. By default, Amazon Textract will store the results internally and can only be accessed by the Get API operations. With <code>OutputConfig</code> enabled, you can set the name of the bucket the output will be sent to the file prefix of the results where you can download your results. Additionally, you can set the <code>KMSKeyID</code> parameter to a customer master key (CMK) to encrypt your output. Without this parameter set Amazon Textract will encrypt server-side using the AWS managed CMK for Amazon S3.</p> <p>Decryption of Customer Content is necessary for processing of the documents by Amazon Textract. If your account is opted out under an AI services opt out policy then all unencrypted Customer Content is immediately and permanently deleted after the Customer Content has been processed by the service. No copy of of the output is retained by Amazon Textract. For information about how to opt out, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html"> Managing AI services opt-out policy. </a> </p> <p>For more information on data privacy, see the <a href="https://aws.amazon.com/compliance/data-privacy-faq/">Data Privacy FAQ</a>.</p>',
)

export type OutputConfig = typeof OutputConfigSchema.infer

export const KMSKeyIdSchema = type('string')
  .and(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KMSKeyId = typeof KMSKeyIdSchema.infer

export const StartDocumentAnalysisRequestSchema = type({
  DocumentLocation: type(DocumentLocationSchema).and(
    type('unknown').describe('The location of the document to be processed.'),
  ),
  FeatureTypes: type(FeatureTypesSchema).and(
    type('unknown').describe(
      "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. To perform both types of analysis, add TABLES and FORMS to <code>FeatureTypes</code>. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartDocumentAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
    ),
  ),
  'OutputConfig?': type(OutputConfigSchema).and(
    type('unknown').describe(
      'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the GetDocumentAnalysis operation.',
    ),
  ),
  'KMSKeyId?': type(KMSKeyIdSchema).and(
    type('unknown').describe(
      'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
    ),
  ),
  'QueriesConfig?': QueriesConfigSchema,
})

export type StartDocumentAnalysisRequest = typeof StartDocumentAnalysisRequestSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const StartDocumentTextDetectionResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier of the text detection job for the document. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
})

export type StartDocumentTextDetectionResponse =
  typeof StartDocumentTextDetectionResponseSchema.infer

export const StartDocumentTextDetectionRequestSchema = type({
  DocumentLocation: type(DocumentLocationSchema).and(
    type('unknown').describe('The location of the document to be processed.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
    ),
  ),
  'OutputConfig?': type(OutputConfigSchema).and(
    type('unknown').describe(
      'Sets if the output will go to a customer defined bucket. By default Amazon Textract will save the results internally to be accessed with the GetDocumentTextDetection operation.',
    ),
  ),
  'KMSKeyId?': type(KMSKeyIdSchema).and(
    type('unknown').describe(
      'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
    ),
  ),
})

export type StartDocumentTextDetectionRequest = typeof StartDocumentTextDetectionRequestSchema.infer

export const StartExpenseAnalysisResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
})

export type StartExpenseAnalysisResponse = typeof StartExpenseAnalysisResponseSchema.infer

export const StartExpenseAnalysisRequestSchema = type({
  DocumentLocation: type(DocumentLocationSchema).and(
    type('unknown').describe('The location of the document to be processed.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a> ',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
    ),
  ),
  'OutputConfig?': type(OutputConfigSchema).and(
    type('unknown').describe(
      'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the <code>GetExpenseAnalysis</code> operation.',
    ),
  ),
  'KMSKeyId?': type(KMSKeyIdSchema).and(
    type('unknown').describe(
      'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
    ),
  ),
})

export type StartExpenseAnalysisRequest = typeof StartExpenseAnalysisRequestSchema.infer

export const StartLendingAnalysisResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
    ),
  ),
})

export type StartLendingAnalysisResponse = typeof StartLendingAnalysisResponseSchema.infer

export const StartLendingAnalysisRequestSchema = type({
  DocumentLocation: DocumentLocationSchema,
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartLendingAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-sync.html">Calling Amazon Textract Asynchronous Operations</a>.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'An identifier that you specify to be included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).',
    ),
  ),
  'NotificationChannel?': NotificationChannelSchema,
  'OutputConfig?': OutputConfigSchema,
  'KMSKeyId?': type(KMSKeyIdSchema).and(
    type('unknown').describe(
      'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side, using SSE-S3. ',
    ),
  ),
})

export type StartLendingAnalysisRequest = typeof StartLendingAnalysisRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetTextractAnalyzeDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.AnalyzeDocument'",
    })['~standard'],
  },
  json: { '~standard': AnalyzeDocumentRequestSchema['~standard'] },
  response: { '~standard': AnalyzeDocumentResponseSchema['~standard'] },
})

export const postXAmzTargetTextractAnalyzeExpenseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.AnalyzeExpense'",
    })['~standard'],
  },
  json: { '~standard': AnalyzeExpenseRequestSchema['~standard'] },
  response: { '~standard': AnalyzeExpenseResponseSchema['~standard'] },
})

export const postXAmzTargetTextractAnalyzeIDHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.AnalyzeID'",
    })['~standard'],
  },
  json: { '~standard': AnalyzeIDRequestSchema['~standard'] },
  response: { '~standard': AnalyzeIDResponseSchema['~standard'] },
})

export const postXAmzTargetTextractDetectDocumentTextHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.DetectDocumentText'",
    })['~standard'],
  },
  json: { '~standard': DetectDocumentTextRequestSchema['~standard'] },
  response: { '~standard': DetectDocumentTextResponseSchema['~standard'] },
})

export const postXAmzTargetTextractGetDocumentAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.GetDocumentAnalysis'",
    })['~standard'],
  },
  json: { '~standard': GetDocumentAnalysisRequestSchema['~standard'] },
  response: { '~standard': GetDocumentAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetTextractGetDocumentTextDetectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.GetDocumentTextDetection'",
    })['~standard'],
  },
  json: { '~standard': GetDocumentTextDetectionRequestSchema['~standard'] },
  response: { '~standard': GetDocumentTextDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetTextractGetExpenseAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.GetExpenseAnalysis'",
    })['~standard'],
  },
  json: { '~standard': GetExpenseAnalysisRequestSchema['~standard'] },
  response: { '~standard': GetExpenseAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetTextractGetLendingAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.GetLendingAnalysis'",
    })['~standard'],
  },
  json: { '~standard': GetLendingAnalysisRequestSchema['~standard'] },
  response: { '~standard': GetLendingAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetTextractGetLendingAnalysisSummaryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.GetLendingAnalysisSummary'",
    })['~standard'],
  },
  json: { '~standard': GetLendingAnalysisSummaryRequestSchema['~standard'] },
  response: { '~standard': GetLendingAnalysisSummaryResponseSchema['~standard'] },
})

export const postXAmzTargetTextractStartDocumentAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.StartDocumentAnalysis'",
    })['~standard'],
  },
  json: { '~standard': StartDocumentAnalysisRequestSchema['~standard'] },
  response: { '~standard': StartDocumentAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetTextractStartDocumentTextDetectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.StartDocumentTextDetection'",
    })['~standard'],
  },
  json: { '~standard': StartDocumentTextDetectionRequestSchema['~standard'] },
  response: { '~standard': StartDocumentTextDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetTextractStartExpenseAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.StartExpenseAnalysis'",
    })['~standard'],
  },
  json: { '~standard': StartExpenseAnalysisRequestSchema['~standard'] },
  response: { '~standard': StartExpenseAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetTextractStartLendingAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Textract.StartLendingAnalysis'",
    })['~standard'],
  },
  json: { '~standard': StartLendingAnalysisRequestSchema['~standard'] },
  response: { '~standard': StartLendingAnalysisResponseSchema['~standard'] },
})
