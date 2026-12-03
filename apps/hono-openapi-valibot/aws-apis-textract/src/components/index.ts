import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'UInteger' }),
)

export type UInteger = v.InferOutput<typeof UIntegerSchema>

export const DocumentMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Pages: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The number of pages that are detected in the document.')),
        ]),
      }),
    ),
    v.description('Information about the input document.'),
  ),
  v.metadata({ ref: 'DocumentMetadata' }),
)

export type DocumentMetadata = v.InferOutput<typeof DocumentMetadataSchema>

export const BlockTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'BlockType' }),
)

export type BlockType = v.InferOutput<typeof BlockTypeSchema>

export const PercentSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(100),
  ),
  v.metadata({ ref: 'Percent' }),
)

export type Percent = v.InferOutput<typeof PercentSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const TextTypeSchema = v.pipe(
  v.picklist(['HANDWRITING', 'PRINTED']),
  v.metadata({ ref: 'TextType' }),
)

export type TextType = v.InferOutput<typeof TextTypeSchema>

export const FloatSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'Float' }),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const BoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Width: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The width of the bounding box as a ratio of the overall document page width.',
            ),
          ),
        ]),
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
      }),
    ),
    v.description(
      '<p>The bounding box around the detected page, text, key-value pair, table, table cell, or selection element on a document page. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall document page size. For example, if the input image is 700 x 200 pixels, and the top-left coordinate of the bounding box is 350 x 50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall document page dimension. For example, if the document page size is 700 x 200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p>',
    ),
  ),
  v.metadata({ ref: 'BoundingBox' }),
)

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const PointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        X: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('The value of the X coordinate for a point on a <code>Polygon</code>.'),
          ),
        ]),
        Y: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('The value of the Y coordinate for a point on a <code>Polygon</code>.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The X and Y coordinates of a point on a document page. The X and Y values that are returned are ratios of the overall document page size. For example, if the input document is 700 x 200 and the operation returns X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the document page.</p> <p>An array of <code>Point</code> objects, <code>Polygon</code>, is returned by <a>DetectDocumentText</a>. <code>Polygon</code> represents a fine-grained polygon around detected text. For more information, see Geometry in the Amazon Textract Developer Guide. </p>',
    ),
  ),
  v.metadata({ ref: 'Point' }),
)

export type Point = v.InferOutput<typeof PointSchema>

export const PolygonSchema = v.pipe(v.array(PointSchema), v.metadata({ ref: 'Polygon' }))

export type Polygon = v.InferOutput<typeof PolygonSchema>

export const GeometrySchema = v.pipe(
  v.pipe(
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
      'Information about where the following items are located on a document page: detected page, text, key-value pairs, tables, table cells, and selection elements.',
    ),
  ),
  v.metadata({ ref: 'Geometry' }),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const RelationshipTypeSchema = v.pipe(
  v.picklist([
    'VALUE',
    'CHILD',
    'COMPLEX_FEATURES',
    'MERGED_CELL',
    'TITLE',
    'ANSWER',
    'TABLE',
    'TABLE_TITLE',
    'TABLE_FOOTER',
  ]),
  v.metadata({ ref: 'RelationshipType' }),
)

export type RelationshipType = v.InferOutput<typeof RelationshipTypeSchema>

export const IdListSchema = v.pipe(v.array(NonEmptyStringSchema), v.metadata({ ref: 'IdList' }))

export type IdList = v.InferOutput<typeof IdListSchema>

export const RelationshipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          RelationshipTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of relationship between the blocks in the IDs array and the current block. The following list describes the relationship types that can be returned. </p> <ul> <li> <p> <i>VALUE</i> - A list that contains the ID of the VALUE block that's associated with the KEY of a key-value pair.</p> </li> <li> <p> <i>CHILD</i> - A list of IDs that identify blocks found within the current block object. For example, WORD blocks have a CHILD relationship to the LINE block type.</p> </li> <li> <p> <i>MERGED_CELL</i> - A list of IDs that identify each of the MERGED_CELL block types in a table.</p> </li> <li> <p> <i>ANSWER</i> - A list that contains the ID of the QUERY_RESULT block that’s associated with the corresponding QUERY block. </p> </li> <li> <p> <i>TABLE</i> - A list of IDs that identify associated TABLE block types. </p> </li> <li> <p> <i>TABLE_TITLE</i> - A list that contains the ID for the TABLE_TITLE block type in a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - A list of IDs that identify the TABLE_FOOTER block types in a table. </p> </li> </ul>",
            ),
          ),
        ]),
        Ids: v.intersect([
          IdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of IDs for related blocks. You can get the type of the relationship from the <code>Type</code> element.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Information about how blocks are related to each other. A <code>Block</code> object contains 0 or more <code>Relation</code> objects in a list, <code>Relationships</code>. For more information, see <a>Block</a>.</p> <p>The <code>Type</code> element provides the type of the relationship for all blocks in the <code>IDs</code> array. </p>',
    ),
  ),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const RelationshipListSchema = v.pipe(
  v.array(RelationshipSchema),
  v.metadata({ ref: 'RelationshipList' }),
)

export type RelationshipList = v.InferOutput<typeof RelationshipListSchema>

export const EntityTypeSchema = v.pipe(
  v.picklist([
    'KEY',
    'VALUE',
    'COLUMN_HEADER',
    'TABLE_TITLE',
    'TABLE_FOOTER',
    'TABLE_SECTION_TITLE',
    'TABLE_SUMMARY',
    'STRUCTURED_TABLE',
    'SEMI_STRUCTURED_TABLE',
  ]),
  v.metadata({ ref: 'EntityType' }),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const EntityTypesSchema = v.pipe(
  v.array(EntityTypeSchema),
  v.metadata({ ref: 'EntityTypes' }),
)

export type EntityTypes = v.InferOutput<typeof EntityTypesSchema>

export const SelectionStatusSchema = v.pipe(
  v.picklist(['SELECTED', 'NOT_SELECTED']),
  v.metadata({ ref: 'SelectionStatus' }),
)

export type SelectionStatus = v.InferOutput<typeof SelectionStatusSchema>

export const QueryInputSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9\s!"\#\$%'&\(\)\*\+\,\-\.\/:;=\?@\[\\\]\^_`\{\|\}~><]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'QueryInput' }),
)

export type QueryInput = v.InferOutput<typeof QueryInputSchema>

export const QueryPageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9\*\-]+$/), v.minCodePoints(1), v.maxCodePoints(9)),
  v.metadata({ ref: 'QueryPage' }),
)

export type QueryPage = v.InferOutput<typeof QueryPageSchema>

export const QueryPagesSchema = v.pipe(
  v.pipe(v.array(QueryPageSchema), v.minLength(1)),
  v.metadata({ ref: 'QueryPages' }),
)

export type QueryPages = v.InferOutput<typeof QueryPagesSchema>

export const QuerySchema = v.pipe(
  v.pipe(
    v.object({
      Text: v.intersect([
        QueryInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Question that Amazon Textract will apply to the document. An example would be "What is the customer\'s SSN?"',
          ),
        ),
      ]),
      Alias: v.optional(
        v.intersect([
          QueryInputSchema,
          v.pipe(v.any(), v.description('Alias attached to the query, for ease of location.')),
        ]),
      ),
      Pages: v.optional(
        v.intersect([
          QueryPagesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Pages is a parameter that the user inputs to specify which pages to apply a query to. The following is a list of rules for using this parameter.</p> <ul> <li> <p>If a page is not specified, it is set to <code>["1"]</code> by default.</p> </li> <li> <p>The following characters are allowed in the parameter\'s string: <code>0 1 2 3 4 5 6 7 8 9 - *</code>. No whitespace is allowed.</p> </li> <li> <p>When using * to indicate all pages, it must be the only element in the list.</p> </li> <li> <p>You can use page intervals, such as <code>[“1-3”, “1-1”, “4-*”]</code>. Where <code>*</code> indicates last page of document.</p> </li> <li> <p>Specified pages must be greater than 0 and less than or equal to the number of pages in the document.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Each query contains the question you want to ask in the Text and the alias you want to associate.',
    ),
  ),
  v.metadata({ ref: 'Query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const BlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BlockType: v.intersect([
          BlockTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of text item that's recognized. In operations for text detection, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of the LINE <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>WORD</i> - A word detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> </ul> <p>In text analysis operations, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of child <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>KEY_VALUE_SET</i> - Stores the KEY and VALUE <code>Block</code> objects for linked text that's detected on a document page. Use the <code>EntityType</code> field to determine if a KEY_VALUE_SET object is a KEY <code>Block</code> object or a VALUE <code>Block</code> object. </p> </li> <li> <p> <i>WORD</i> - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> <li> <p> <i>TABLE</i> - A table that's detected on a document page. A table is grid-based information with two or more rows or columns, with a cell span of one row and one column each. </p> </li> <li> <p> <i>TABLE_TITLE</i> - The title of a table. A title is typically a line of text above or below a table, or embedded as the first row of a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - The footer associated with a table. A footer is typically a line or lines of text below a table or embedded as the last row of a table. </p> </li> <li> <p> <i>CELL</i> - A cell within a detected table. The cell is the parent of the block that contains the text in the cell.</p> </li> <li> <p> <i>MERGED_CELL</i> - A cell in a table whose content spans more than one row or column. The <code>Relationships</code> array for this cell contain data from individual cells.</p> </li> <li> <p> <i>SELECTION_ELEMENT</i> - A selection element such as an option button (radio button) or a check box that's detected on a document page. Use the value of <code>SelectionStatus</code> to determine the status of the selection element.</p> </li> <li> <p> <i>SIGNATURE</i> - The location and confidene score of a signature detected on a document page. Can be returned as part of a Key-Value pair or a detected cell.</p> </li> <li> <p> <i>QUERY</i> - A question asked during the call of AnalyzeDocument. Contains an alias and an ID that attaches it to its answer.</p> </li> <li> <p> <i>QUERY_RESULT</i> - A response to a question asked during the call of analyze document. Comes with an alias and ID for ease of locating in a response. Also contains location and confidence score.</p> </li> </ul>",
            ),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence score that Amazon Textract has in the accuracy of the recognized text and the accuracy of the geometry points around the recognized text.',
            ),
          ),
        ]),
        Text: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description("The word or line of text that's recognized by Amazon Textract. "),
          ),
        ]),
        TextType: v.intersect([
          TextTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The kind of text that Amazon Textract has detected. Can check for handwritten text and printed text.',
            ),
          ),
        ]),
        RowIndex: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The row in which a table cell is located. The first row position is 1. <code>RowIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
            ),
          ),
        ]),
        ColumnIndex: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The column in which a table cell appears. The first column position is 1. <code>ColumnIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
            ),
          ),
        ]),
        RowSpan: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of rows that a table cell spans. <code>RowSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
            ),
          ),
        ]),
        ColumnSpan: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of columns that a table cell spans. <code>ColumnSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>. ",
            ),
          ),
        ]),
        Geometry: v.intersect([
          GeometrySchema,
          v.pipe(
            v.any(),
            v.description(
              'The location of the recognized text on the image. It includes an axis-aligned, coarse bounding box that surrounds the text, and a finer-grain polygon for more accurate spatial information. ',
            ),
          ),
        ]),
        Id: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the recognized text. The identifier is only unique for a single operation. ',
            ),
          ),
        ]),
        Relationships: v.intersect([
          RelationshipListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of relationship objects that describe how blocks are related to each other. For example, a LINE block object contains a CHILD relationship type with the WORD blocks that make up the line of text. There aren't Relationship objects in the list for relationships that don't exist, such as when the current block has no child blocks.",
            ),
          ),
        ]),
        EntityTypes: v.intersect([
          EntityTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of entity. </p> <p>The following entity types can be returned by FORMS analysis:</p> <ul> <li> <p> <i>KEY</i> - An identifier for a field on the document.</p> </li> <li> <p> <i>VALUE</i> - The field text.</p> </li> </ul> <p>The following entity types can be returned by TABLES analysis:</p> <ul> <li> <p> <i>COLUMN_HEADER</i> - Identifies a cell that is a header of a column. </p> </li> <li> <p> <i>TABLE_TITLE</i> - Identifies a cell that is a title within the table. </p> </li> <li> <p> <i>TABLE_SECTION_TITLE</i> - Identifies a cell that is a title of a section within a table. A section title is a cell that typically spans an entire row above a section. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - Identifies a cell that is a footer of a table. </p> </li> <li> <p> <i>TABLE_SUMMARY</i> - Identifies a summary cell of a table. A summary cell can be a row of a table or an additional, smaller table that contains summary information for another table. </p> </li> <li> <p> <i>STRUCTURED_TABLE </i> - Identifies a table with column headers where the content of each row corresponds to the headers. </p> </li> <li> <p> <i>SEMI_STRUCTURED_TABLE</i> - Identifies a non-structured table. </p> </li> </ul> <p> <code>EntityTypes</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.</p>",
            ),
          ),
        ]),
        SelectionStatus: v.intersect([
          SelectionStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The selection status of a selection element, such as an option button or check box. ',
            ),
          ),
        ]),
        Page: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The page on which a block was detected. <code>Page</code> is returned by synchronous and asynchronous operations. Page values greater than 1 are only returned for multipage documents that are in PDF or TIFF format. A scanned image (JPEG/PNG) provided to an asynchronous operation, even if it contains multiple document pages, is considered a single-page document. This means that for scanned images the value of <code>Page</code> is always 1. Synchronous operations will also return a <code>Page</code> value of 1 because every input document is considered to be a single-page document.',
            ),
          ),
        ]),
        Query: v.intersect([QuerySchema, v.pipe(v.any(), v.description('<p/>'))]),
      }),
    ),
    v.description(
      '<p>A <code>Block</code> represents items that are recognized in a document within a group of pixels close to each other. The information returned in a <code>Block</code> object depends on the type of operation. In text detection for documents (for example <a>DetectDocumentText</a>), you get information about the detected words and lines of text. In text analysis (for example <a>AnalyzeDocument</a>), you can also get information about the fields, tables, and selection elements that are detected in the document.</p> <p>An array of <code>Block</code> objects is returned by both synchronous and asynchronous operations. In synchronous operations, such as <a>DetectDocumentText</a>, the array of <code>Block</code> objects is the entire set of results. In asynchronous operations, such as <a>GetDocumentAnalysis</a>, the array is returned over one or more responses.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/how-it-works.html">How Amazon Textract Works</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'Block' }),
)

export type Block = v.InferOutput<typeof BlockSchema>

export const BlockListSchema = v.pipe(v.array(BlockSchema), v.metadata({ ref: 'BlockList' }))

export type BlockList = v.InferOutput<typeof BlockListSchema>

export const HumanLoopArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'HumanLoopArn' }),
)

export type HumanLoopArn = v.InferOutput<typeof HumanLoopArnSchema>

export const HumanLoopActivationReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HumanLoopActivationReason' }),
)

export type HumanLoopActivationReason = v.InferOutput<typeof HumanLoopActivationReasonSchema>

export const HumanLoopActivationReasonsSchema = v.pipe(
  v.pipe(v.array(HumanLoopActivationReasonSchema), v.minLength(1)),
  v.metadata({ ref: 'HumanLoopActivationReasons' }),
)

export type HumanLoopActivationReasons = v.InferOutput<typeof HumanLoopActivationReasonsSchema>

export const HumanLoopActivationConditionsEvaluationResultsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(10240)),
  v.metadata({ ref: 'HumanLoopActivationConditionsEvaluationResults' }),
)

export type HumanLoopActivationConditionsEvaluationResults = v.InferOutput<
  typeof HumanLoopActivationConditionsEvaluationResultsSchema
>

export const HumanLoopActivationOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HumanLoopArn: v.intersect([
          HumanLoopArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the HumanLoop created.'),
          ),
        ]),
        HumanLoopActivationReasons: v.intersect([
          HumanLoopActivationReasonsSchema,
          v.pipe(v.any(), v.description('Shows if and why human review was needed.')),
        ]),
        HumanLoopActivationConditionsEvaluationResults: v.intersect([
          HumanLoopActivationConditionsEvaluationResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Shows the result of condition evaluations, including those conditions which activated a human review.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
    ),
  ),
  v.metadata({ ref: 'HumanLoopActivationOutput' }),
)

export type HumanLoopActivationOutput = v.InferOutput<typeof HumanLoopActivationOutputSchema>

export const AnalyzeDocumentResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(
          v.any(),
          v.description('Metadata about the analyzed document. An example is the number of pages.'),
        ),
      ]),
      Blocks: v.intersect([
        BlockListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The items that are detected and analyzed by <code>AnalyzeDocument</code>.',
          ),
        ),
      ]),
      HumanLoopActivationOutput: v.intersect([
        HumanLoopActivationOutputSchema,
        v.pipe(v.any(), v.description('Shows the results of the human in the loop evaluation.')),
      ]),
      AnalyzeDocumentModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the model used to analyze the document.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AnalyzeDocumentResponse' }),
)

export type AnalyzeDocumentResponse = v.InferOutput<typeof AnalyzeDocumentResponseSchema>

export const ImageBlobSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10485760)),
  v.metadata({ ref: 'ImageBlob' }),
)

export type ImageBlob = v.InferOutput<typeof ImageBlobSchema>

export const S3BucketSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z\.\-_]*/), v.minCodePoints(3), v.maxCodePoints(255)),
  v.metadata({ ref: 'S3Bucket' }),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3ObjectNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectName' }),
)

export type S3ObjectName = v.InferOutput<typeof S3ObjectNameSchema>

export const S3ObjectVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectVersion' }),
)

export type S3ObjectVersion = v.InferOutput<typeof S3ObjectVersionSchema>

export const S3ObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Bucket: v.intersect([
          S3BucketSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the S3 bucket. Note that the # character is not valid in the file name.',
            ),
          ),
        ]),
        Name: v.intersect([
          S3ObjectNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The file name of the input document. Synchronous operations can use image files that are in JPEG or PNG format. Asynchronous operations also support PDF and TIFF format files.',
            ),
          ),
        ]),
        Version: v.intersect([
          S3ObjectVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the bucket has versioning enabled, you can specify the object version. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The S3 bucket name and file name that identifies the document.</p> <p>The AWS Region for the S3 bucket that contains the document must match the Region that you use for Amazon Textract operations.</p> <p>For Amazon Textract to process a file in an S3 bucket, the user must have permission to access the S3 bucket and file. </p>',
    ),
  ),
  v.metadata({ ref: 'S3Object' }),
)

export type S3Object = v.InferOutput<typeof S3ObjectSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Bytes: v.intersect([
          ImageBlobSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A blob of base64-encoded document bytes. The maximum size of a document that's provided in a blob of bytes is 5 MB. The document bytes must be in PNG or JPEG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. </p>",
            ),
          ),
        ]),
        S3Object: v.intersect([
          S3ObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              "Identifies an S3 object as the document source. The maximum size of a document that's stored in an S3 bucket is 5 MB.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The input document, either as bytes or as an S3 object.</p> <p>You pass image bytes to an Amazon Textract API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass a document loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64 encoded. Your code might not need to encode document file bytes if you're using an AWS SDK to call Amazon Textract API operations. </p> <p>You pass images stored in an S3 bucket to an Amazon Textract API operation by using the <code>S3Object</code> property. Documents stored in an S3 bucket don't need to be base64 encoded.</p> <p>The AWS Region for the S3 bucket that contains the S3 object must match the AWS Region that you use for Amazon Textract operations.</p> <p>If you use the AWS CLI to call Amazon Textract operations, passing image bytes using the Bytes property isn't supported. You must first upload the document to an Amazon S3 bucket, and then call the operation using the S3Object property.</p> <p>For Amazon Textract to process an S3 object, the user must have permission to access the S3 object. </p>",
    ),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const FeatureTypeSchema = v.pipe(
  v.picklist(['TABLES', 'FORMS', 'QUERIES', 'SIGNATURES']),
  v.metadata({ ref: 'FeatureType' }),
)

export type FeatureType = v.InferOutput<typeof FeatureTypeSchema>

export const FeatureTypesSchema = v.pipe(
  v.array(FeatureTypeSchema),
  v.metadata({ ref: 'FeatureTypes' }),
)

export type FeatureTypes = v.InferOutput<typeof FeatureTypesSchema>

export const HumanLoopNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9](-*[a-z0-9])*/), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'HumanLoopName' }),
)

export type HumanLoopName = v.InferOutput<typeof HumanLoopNameSchema>

export const FlowDefinitionArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'FlowDefinitionArn' }),
)

export type FlowDefinitionArn = v.InferOutput<typeof FlowDefinitionArnSchema>

export const ContentClassifierSchema = v.pipe(
  v.picklist(['FreeOfPersonallyIdentifiableInformation', 'FreeOfAdultContent']),
  v.metadata({ ref: 'ContentClassifier' }),
)

export type ContentClassifier = v.InferOutput<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = v.pipe(
  v.pipe(v.array(ContentClassifierSchema), v.maxLength(256)),
  v.metadata({ ref: 'ContentClassifiers' }),
)

export type ContentClassifiers = v.InferOutput<typeof ContentClassifiersSchema>

export const HumanLoopDataAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContentClassifiers: v.intersect([
          ContentClassifiersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets whether the input image is free of personally identifiable information or adult content.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information and adult content. ',
    ),
  ),
  v.metadata({ ref: 'HumanLoopDataAttributes' }),
)

export type HumanLoopDataAttributes = v.InferOutput<typeof HumanLoopDataAttributesSchema>

export const HumanLoopConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HumanLoopName: v.intersect([
        HumanLoopNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the human workflow used for this image. This should be kept unique within a region.',
          ),
        ),
      ]),
      FlowDefinitionArn: v.intersect([
        FlowDefinitionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow definition.')),
      ]),
      DataAttributes: v.optional(
        v.intersect([
          HumanLoopDataAttributesSchema,
          v.pipe(v.any(), v.description('Sets attributes of the input data.')),
        ]),
      ),
    }),
    v.description(
      'Sets up the human review workflow the document will be sent to if one of the conditions is met. You can also set certain attributes of the image before review. ',
    ),
  ),
  v.metadata({ ref: 'HumanLoopConfig' }),
)

export type HumanLoopConfig = v.InferOutput<typeof HumanLoopConfigSchema>

export const QueriesSchema = v.pipe(
  v.pipe(v.array(QuerySchema), v.minLength(1)),
  v.metadata({ ref: 'Queries' }),
)

export type Queries = v.InferOutput<typeof QueriesSchema>

export const QueriesConfigSchema = v.pipe(
  v.pipe(
    v.object({ Queries: v.intersect([QueriesSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'QueriesConfig' }),
)

export type QueriesConfig = v.InferOutput<typeof QueriesConfigSchema>

export const AnalyzeDocumentRequestSchema = v.pipe(
  v.object({
    Document: v.intersect([
      DocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG, PNG, PDF, or TIFF format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
        ),
      ),
    ]),
    FeatureTypes: v.intersect([
      FeatureTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. Add SIGNATURES to return the locations of detected signatures. To perform both forms and table analysis, add TABLES and FORMS to <code>FeatureTypes</code>. To detect signatures within form data and table data, add SIGNATURES to either TABLES or FORMS. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
        ),
      ),
    ]),
    HumanLoopConfig: v.optional(
      v.intersect([
        HumanLoopConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the configuration for the human in the loop workflow for analyzing documents.',
          ),
        ),
      ]),
    ),
    QueriesConfig: v.optional(
      v.intersect([
        QueriesConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains Queries and the alias for those Queries, as determined by the input. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AnalyzeDocumentRequest' }),
)

export type AnalyzeDocumentRequest = v.InferOutput<typeof AnalyzeDocumentRequestSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InvalidS3ObjectExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3ObjectException' }),
)

export type InvalidS3ObjectException = v.InferOutput<typeof InvalidS3ObjectExceptionSchema>

export const UnsupportedDocumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedDocumentException' }),
)

export type UnsupportedDocumentException = v.InferOutput<typeof UnsupportedDocumentExceptionSchema>

export const DocumentTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DocumentTooLargeException' }),
)

export type DocumentTooLargeException = v.InferOutput<typeof DocumentTooLargeExceptionSchema>

export const BadDocumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BadDocumentException' }),
)

export type BadDocumentException = v.InferOutput<typeof BadDocumentExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ProvisionedThroughputExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ProvisionedThroughputExceededException' }),
)

export type ProvisionedThroughputExceededException = v.InferOutput<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const InternalServerErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalServerError' }))

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const HumanLoopQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HumanLoopQuotaExceededException' }),
)

export type HumanLoopQuotaExceededException = v.InferOutput<
  typeof HumanLoopQuotaExceededExceptionSchema
>

export const ExpenseTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Text: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The word or line of text detected by Amazon Textract.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('The confidence of accuracy, as a percentage.')),
        ]),
      }),
    ),
    v.description(
      'An object used to store information about the Type detected by Amazon Textract.',
    ),
  ),
  v.metadata({ ref: 'ExpenseType' }),
)

export type ExpenseType = v.InferOutput<typeof ExpenseTypeSchema>

export const ExpenseDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Text: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The word or line of text recognized by Amazon Textract')),
        ]),
        Geometry: GeometrySchema,
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('The confidence in detection, as a percentage')),
        ]),
      }),
    ),
    v.description(
      'An object used to store information about the Value or Label detected by Amazon Textract.',
    ),
  ),
  v.metadata({ ref: 'ExpenseDetection' }),
)

export type ExpenseDetection = v.InferOutput<typeof ExpenseDetectionSchema>

export const ExpenseCurrencySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Currency code for detected currency. the current supported codes are:</p> <ul> <li> <p>USD</p> </li> <li> <p>EUR</p> </li> <li> <p>GBP</p> </li> <li> <p>CAD</p> </li> <li> <p>INR</p> </li> <li> <p>JPY</p> </li> <li> <p>CHF</p> </li> <li> <p>AUD</p> </li> <li> <p>CNY</p> </li> <li> <p>BZR</p> </li> <li> <p>SEK</p> </li> <li> <p>HKD</p> </li> </ul>',
            ),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Percentage confideence in the detected currency.')),
        ]),
      }),
    ),
    v.description('Returns the kind of currency detected.'),
  ),
  v.metadata({ ref: 'ExpenseCurrency' }),
)

export type ExpenseCurrency = v.InferOutput<typeof ExpenseCurrencySchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const ExpenseGroupPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Types: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description('Informs you on whether the expense group is a name or an address.'),
          ),
        ]),
        Id: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides a group Id number, which will be the same for each in the group.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Shows the group that a certain key belongs to. This helps differentiate between names and addresses for different organizations, that can be hard to determine via JSON response.',
    ),
  ),
  v.metadata({ ref: 'ExpenseGroupProperty' }),
)

export type ExpenseGroupProperty = v.InferOutput<typeof ExpenseGroupPropertySchema>

export const ExpenseGroupPropertyListSchema = v.pipe(
  v.array(ExpenseGroupPropertySchema),
  v.metadata({ ref: 'ExpenseGroupPropertyList' }),
)

export type ExpenseGroupPropertyList = v.InferOutput<typeof ExpenseGroupPropertyListSchema>

export const ExpenseFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ExpenseTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The implied label of a detected element. Present alongside LabelDetection for explicit elements.',
            ),
          ),
        ]),
        LabelDetection: v.intersect([
          ExpenseDetectionSchema,
          v.pipe(v.any(), v.description('The explicitly stated label of a detected element.')),
        ]),
        ValueDetection: v.intersect([
          ExpenseDetectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of a detected element. Present in explicit and implicit elements.',
            ),
          ),
        ]),
        PageNumber: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The page number the value was detected on.')),
        ]),
        Currency: v.intersect([
          ExpenseCurrencySchema,
          v.pipe(
            v.any(),
            v.description(
              'Shows the kind of currency, both the code and confidence associated with any monatary value detected.',
            ),
          ),
        ]),
        GroupProperties: v.intersect([
          ExpenseGroupPropertyListSchema,
          v.pipe(
            v.any(),
            v.description(
              "Shows which group a response object belongs to, such as whether an address line belongs to the vendor's address or the recipent's address.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Breakdown of detected information, seperated into the catagories Type, LabelDetection, and ValueDetection',
    ),
  ),
  v.metadata({ ref: 'ExpenseField' }),
)

export type ExpenseField = v.InferOutput<typeof ExpenseFieldSchema>

export const ExpenseFieldListSchema = v.pipe(
  v.array(ExpenseFieldSchema),
  v.metadata({ ref: 'ExpenseFieldList' }),
)

export type ExpenseFieldList = v.InferOutput<typeof ExpenseFieldListSchema>

export const LineItemFieldsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LineItemExpenseFields: v.intersect([
          ExpenseFieldListSchema,
          v.pipe(
            v.any(),
            v.description('ExpenseFields used to show information from detected lines on a table.'),
          ),
        ]),
      }),
    ),
    v.description(
      "A structure that holds information about the different lines found in a document's tables.",
    ),
  ),
  v.metadata({ ref: 'LineItemFields' }),
)

export type LineItemFields = v.InferOutput<typeof LineItemFieldsSchema>

export const LineItemListSchema = v.pipe(
  v.array(LineItemFieldsSchema),
  v.metadata({ ref: 'LineItemList' }),
)

export type LineItemList = v.InferOutput<typeof LineItemListSchema>

export const LineItemGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LineItemGroupIndex: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number used to identify a specific table in a document. The first table encountered will have a LineItemGroupIndex of 1, the second 2, etc.',
            ),
          ),
        ]),
        LineItems: v.intersect([
          LineItemListSchema,
          v.pipe(
            v.any(),
            v.description('The breakdown of information on a particular line of a table. '),
          ),
        ]),
      }),
    ),
    v.description(
      "A grouping of tables which contain LineItems, with each table identified by the table's <code>LineItemGroupIndex</code>.",
    ),
  ),
  v.metadata({ ref: 'LineItemGroup' }),
)

export type LineItemGroup = v.InferOutput<typeof LineItemGroupSchema>

export const LineItemGroupListSchema = v.pipe(
  v.array(LineItemGroupSchema),
  v.metadata({ ref: 'LineItemGroupList' }),
)

export type LineItemGroupList = v.InferOutput<typeof LineItemGroupListSchema>

export const ExpenseDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExpenseIndex: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes which invoice or receipt in the document the information is coming from. First document will be 1, the second 2, and so on.',
            ),
          ),
        ]),
        SummaryFields: v.intersect([
          ExpenseFieldListSchema,
          v.pipe(
            v.any(),
            v.description('Any information found outside of a table by Amazon Textract.'),
          ),
        ]),
        LineItemGroups: v.intersect([
          LineItemGroupListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information detected on each table of a document, seperated into <code>LineItems</code>.',
            ),
          ),
        ]),
        Blocks: v.intersect([
          BlockListSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a block object, the same as reported when DetectDocumentText is run on a document. It provides word level recognition of text.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The structure holding all the information returned by AnalyzeExpense'),
  ),
  v.metadata({ ref: 'ExpenseDocument' }),
)

export type ExpenseDocument = v.InferOutput<typeof ExpenseDocumentSchema>

export const ExpenseDocumentListSchema = v.pipe(
  v.array(ExpenseDocumentSchema),
  v.metadata({ ref: 'ExpenseDocumentList' }),
)

export type ExpenseDocumentList = v.InferOutput<typeof ExpenseDocumentListSchema>

export const AnalyzeExpenseResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: DocumentMetadataSchema,
      ExpenseDocuments: v.intersect([
        ExpenseDocumentListSchema,
        v.pipe(v.any(), v.description('The expenses detected by Amazon Textract.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AnalyzeExpenseResponse' }),
)

export type AnalyzeExpenseResponse = v.InferOutput<typeof AnalyzeExpenseResponseSchema>

export const AnalyzeExpenseRequestSchema = v.pipe(
  v.object({ Document: DocumentSchema }),
  v.metadata({ ref: 'AnalyzeExpenseRequest' }),
)

export type AnalyzeExpenseRequest = v.InferOutput<typeof AnalyzeExpenseRequestSchema>

export const ValueTypeSchema = v.pipe(v.literal('DATE'), v.metadata({ ref: 'ValueType' }))

export type ValueType = v.InferOutput<typeof ValueTypeSchema>

export const NormalizedValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The value of the date, written as Year-Month-DayTHour:Minute:Second.'),
          ),
        ]),
        ValueType: v.intersect([
          ValueTypeSchema,
          v.pipe(
            v.any(),
            v.description('The normalized type of the value detected. In this case, DATE.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information relating to dates in a document, including the type of value, and the value.',
    ),
  ),
  v.metadata({ ref: 'NormalizedValue' }),
)

export type NormalizedValue = v.InferOutput<typeof NormalizedValueSchema>

export const AnalyzeIDDetectionsSchema = v.pipe(
  v.pipe(
    v.object({
      Text: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Text of either the normalized field or value associated with it.'),
        ),
      ]),
      NormalizedValue: v.optional(
        v.intersect([
          NormalizedValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Only returned for dates, returns the type of value detected and the date written in a more machine readable way.',
            ),
          ),
        ]),
      ),
      Confidence: v.optional(
        v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('The confidence score of the detected text.')),
        ]),
      ),
    }),
    v.description('Used to contain the information detected by an AnalyzeID operation.'),
  ),
  v.metadata({ ref: 'AnalyzeIDDetections' }),
)

export type AnalyzeIDDetections = v.InferOutput<typeof AnalyzeIDDetectionsSchema>

export const IdentityDocumentFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ Type: AnalyzeIDDetectionsSchema, ValueDetection: AnalyzeIDDetectionsSchema }),
    ),
    v.description(
      'Structure containing both the normalized type of the extracted information and the text associated with it. These are extracted as Type and Value respectively.',
    ),
  ),
  v.metadata({ ref: 'IdentityDocumentField' }),
)

export type IdentityDocumentField = v.InferOutput<typeof IdentityDocumentFieldSchema>

export const IdentityDocumentFieldListSchema = v.pipe(
  v.array(IdentityDocumentFieldSchema),
  v.metadata({ ref: 'IdentityDocumentFieldList' }),
)

export type IdentityDocumentFieldList = v.InferOutput<typeof IdentityDocumentFieldListSchema>

export const IdentityDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentIndex: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes the placement of a document in the IdentityDocument list. The first document is marked 1, the second 2 and so on.',
            ),
          ),
        ]),
        IdentityDocumentFields: v.intersect([
          IdentityDocumentFieldListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The structure used to record information extracted from identity documents. Contains both normalized field and value of the extracted text.',
            ),
          ),
        ]),
        Blocks: v.intersect([
          BlockListSchema,
          v.pipe(
            v.any(),
            v.description('Individual word recognition, as returned by document detection.'),
          ),
        ]),
      }),
    ),
    v.description('The structure that lists each document processed in an AnalyzeID operation.'),
  ),
  v.metadata({ ref: 'IdentityDocument' }),
)

export type IdentityDocument = v.InferOutput<typeof IdentityDocumentSchema>

export const IdentityDocumentListSchema = v.pipe(
  v.array(IdentityDocumentSchema),
  v.metadata({ ref: 'IdentityDocumentList' }),
)

export type IdentityDocumentList = v.InferOutput<typeof IdentityDocumentListSchema>

export const AnalyzeIDResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityDocuments: v.intersect([
        IdentityDocumentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of documents processed by AnalyzeID. Includes a number denoting their place in the list and the response structure for the document.',
          ),
        ),
      ]),
      DocumentMetadata: DocumentMetadataSchema,
      AnalyzeIDModelVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the AnalyzeIdentity API being used to process documents.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AnalyzeIDResponse' }),
)

export type AnalyzeIDResponse = v.InferOutput<typeof AnalyzeIDResponseSchema>

export const DocumentPagesSchema = v.pipe(
  v.pipe(v.array(DocumentSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'DocumentPages' }),
)

export type DocumentPages = v.InferOutput<typeof DocumentPagesSchema>

export const AnalyzeIDRequestSchema = v.pipe(
  v.object({
    DocumentPages: v.intersect([
      DocumentPagesSchema,
      v.pipe(v.any(), v.description('The document being passed to AnalyzeID.')),
    ]),
  }),
  v.metadata({ ref: 'AnalyzeIDRequest' }),
)

export type AnalyzeIDRequest = v.InferOutput<typeof AnalyzeIDRequestSchema>

export const DetectDocumentTextResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata about the document. It contains the number of pages that are detected in the document.',
          ),
        ),
      ]),
      Blocks: v.intersect([
        BlockListSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of <code>Block</code> objects that contain the text that's detected in the document.",
          ),
        ),
      ]),
      DetectDocumentTextModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DetectDocumentTextResponse' }),
)

export type DetectDocumentTextResponse = v.InferOutput<typeof DetectDocumentTextResponseSchema>

export const DetectDocumentTextRequestSchema = v.pipe(
  v.object({
    Document: v.intersect([
      DocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG or PNG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DetectDocumentTextRequest' }),
)

export type DetectDocumentTextRequest = v.InferOutput<typeof DetectDocumentTextRequestSchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'PARTIAL_SUCCESS']),
  v.metadata({ ref: 'JobStatus' }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorCode' }))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const PagesSchema = v.pipe(v.array(UIntegerSchema), v.metadata({ ref: 'Pages' }))

export type Pages = v.InferOutput<typeof PagesSchema>

export const WarningSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code for the warning.')),
        ]),
        Pages: v.intersect([
          PagesSchema,
          v.pipe(v.any(), v.description('A list of the pages that the warning applies to.')),
        ]),
      }),
    ),
    v.description(
      'A warning about an issue that occurred during asynchronous text analysis (<a>StartDocumentAnalysis</a>) or asynchronous document text detection (<a>StartDocumentTextDetection</a>). ',
    ),
  ),
  v.metadata({ ref: 'Warning' }),
)

export type Warning = v.InferOutput<typeof WarningSchema>

export const WarningsSchema = v.pipe(v.array(WarningSchema), v.metadata({ ref: 'Warnings' }))

export type Warnings = v.InferOutput<typeof WarningsSchema>

export const StatusMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusMessage' }))

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const GetDocumentAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
          ),
        ),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the text detection job.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text detection results.',
          ),
        ),
      ]),
      Blocks: v.intersect([
        BlockListSchema,
        v.pipe(v.any(), v.description('The results of the text-analysis operation.')),
      ]),
      Warnings: v.intersect([
        WarningsSchema,
        v.pipe(
          v.any(),
          v.description('A list of warnings that occurred during the document-analysis operation.'),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns if the detection job could not be completed. Contains explanation for what error occured.',
          ),
        ),
      ]),
      AnalyzeDocumentModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDocumentAnalysisResponse' }),
)

export type GetDocumentAnalysisResponse = v.InferOutput<typeof GetDocumentAnalysisResponseSchema>

export const JobIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'JobId' }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetDocumentAnalysisRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the text-detection job. The <code>JobId</code> is returned from <code>StartDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value that you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDocumentAnalysisRequest' }),
)

export type GetDocumentAnalysisRequest = v.InferOutput<typeof GetDocumentAnalysisRequestSchema>

export const InvalidJobIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidJobIdException' }),
)

export type InvalidJobIdException = v.InferOutput<typeof InvalidJobIdExceptionSchema>

export const InvalidKMSKeyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidKMSKeyException' }),
)

export type InvalidKMSKeyException = v.InferOutput<typeof InvalidKMSKeyExceptionSchema>

export const GetDocumentTextDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
          ),
        ),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the text detection job.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
          ),
        ),
      ]),
      Blocks: v.intersect([
        BlockListSchema,
        v.pipe(v.any(), v.description('The results of the text-detection operation.')),
      ]),
      Warnings: v.intersect([
        WarningsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of warnings that occurred during the text-detection operation for the document.',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
          ),
        ),
      ]),
      DetectDocumentTextModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDocumentTextDetectionResponse' }),
)

export type GetDocumentTextDetectionResponse = v.InferOutput<
  typeof GetDocumentTextDetectionResponseSchema
>

export const GetDocumentTextDetectionRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDocumentTextDetectionRequest' }),
)

export type GetDocumentTextDetectionRequest = v.InferOutput<
  typeof GetDocumentTextDetectionRequestSchema
>

export const GetExpenseAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract operation.',
          ),
        ),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the text detection job.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
          ),
        ),
      ]),
      ExpenseDocuments: v.intersect([
        ExpenseDocumentListSchema,
        v.pipe(v.any(), v.description('The expenses detected by Amazon Textract.')),
      ]),
      Warnings: v.intersect([
        WarningsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of warnings that occurred during the text-detection operation for the document.',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
          ),
        ),
      ]),
      AnalyzeExpenseModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current model version of AnalyzeExpense.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetExpenseAnalysisResponse' }),
)

export type GetExpenseAnalysisResponse = v.InferOutput<typeof GetExpenseAnalysisResponseSchema>

export const GetExpenseAnalysisRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value you can specify is 20. If you specify a value greater than 20, a maximum of 20 results is returned. The default value is 20.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetExpenseAnalysisRequest' }),
)

export type GetExpenseAnalysisRequest = v.InferOutput<typeof GetExpenseAnalysisRequestSchema>

export const PredictionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The predicted value of a detected object.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description("Amazon Textract's confidence in its predicted value.")),
        ]),
      }),
    ),
    v.description(
      'Contains information regarding predicted values returned by Amazon Textract operations, including the predicted value and the confidence in the predicted value.',
    ),
  ),
  v.metadata({ ref: 'Prediction' }),
)

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const PredictionListSchema = v.pipe(
  v.array(PredictionSchema),
  v.metadata({ ref: 'PredictionList' }),
)

export type PredictionList = v.InferOutput<typeof PredictionListSchema>

export const PageClassificationSchema = v.pipe(
  v.pipe(
    v.object({
      PageType: v.intersect([
        PredictionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class, or document type, assigned to a detected Page object. The class, or document type, assigned to a detected Page object.',
          ),
        ),
      ]),
      PageNumber: v.intersect([
        PredictionListSchema,
        v.pipe(
          v.any(),
          v.description(
            " The page number the value was detected on, relative to Amazon Textract's starting position.",
          ),
        ),
      ]),
    }),
    v.description(
      "The class assigned to a Page object detected in an input document. Contains information regarding the predicted type/class of a document's page and the page number that the Page object was detected on.",
    ),
  ),
  v.metadata({ ref: 'PageClassification' }),
)

export type PageClassification = v.InferOutput<typeof PageClassificationSchema>

export const LendingDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Text: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The text extracted for a detected value in a lending document.'),
          ),
        ]),
        SelectionStatus: v.intersect([
          SelectionStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The selection status of a selection element, such as an option button or check box.',
            ),
          ),
        ]),
        Geometry: GeometrySchema,
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence level for the text of a detected value in a lending document.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The results extracted for a lending document.'),
  ),
  v.metadata({ ref: 'LendingDetection' }),
)

export type LendingDetection = v.InferOutput<typeof LendingDetectionSchema>

export const LendingDetectionListSchema = v.pipe(
  v.array(LendingDetectionSchema),
  v.metadata({ ref: 'LendingDetectionList' }),
)

export type LendingDetectionList = v.InferOutput<typeof LendingDetectionListSchema>

export const LendingFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The type of the lending document.')),
        ]),
        KeyDetection: LendingDetectionSchema,
        ValueDetections: v.intersect([
          LendingDetectionListSchema,
          v.pipe(v.any(), v.description('An array of LendingDetection objects.')),
        ]),
      }),
    ),
    v.description(
      'Holds the normalized key-value pairs returned by AnalyzeDocument, including the document type, detected text, and geometry.',
    ),
  ),
  v.metadata({ ref: 'LendingField' }),
)

export type LendingField = v.InferOutput<typeof LendingFieldSchema>

export const LendingFieldListSchema = v.pipe(
  v.array(LendingFieldSchema),
  v.metadata({ ref: 'LendingFieldList' }),
)

export type LendingFieldList = v.InferOutput<typeof LendingFieldListSchema>

export const SignatureDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence, from 0 to 100, in the predicted values for a detected signature.',
            ),
          ),
        ]),
        Geometry: GeometrySchema,
      }),
    ),
    v.description('Information regarding a detected signature on a page.'),
  ),
  v.metadata({ ref: 'SignatureDetection' }),
)

export type SignatureDetection = v.InferOutput<typeof SignatureDetectionSchema>

export const SignatureDetectionListSchema = v.pipe(
  v.array(SignatureDetectionSchema),
  v.metadata({ ref: 'SignatureDetectionList' }),
)

export type SignatureDetectionList = v.InferOutput<typeof SignatureDetectionListSchema>

export const LendingDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LendingFields: v.intersect([
          LendingFieldListSchema,
          v.pipe(v.any(), v.description('An array of LendingField objects.')),
        ]),
        SignatureDetections: v.intersect([
          SignatureDetectionListSchema,
          v.pipe(v.any(), v.description('A list of signatures detected in a lending document.')),
        ]),
      }),
    ),
    v.description('Holds the structured data returned by AnalyzeDocument for lending documents.'),
  ),
  v.metadata({ ref: 'LendingDocument' }),
)

export type LendingDocument = v.InferOutput<typeof LendingDocumentSchema>

export const ExtractionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LendingDocument: v.intersect([
          LendingDocumentSchema,
          v.pipe(
            v.any(),
            v.description(
              'Holds the structured data returned by AnalyzeDocument for lending documents.',
            ),
          ),
        ]),
        ExpenseDocument: ExpenseDocumentSchema,
        IdentityDocument: IdentityDocumentSchema,
      }),
    ),
    v.description(
      'Contains information extracted by an analysis operation after using StartLendingAnalysis.',
    ),
  ),
  v.metadata({ ref: 'Extraction' }),
)

export type Extraction = v.InferOutput<typeof ExtractionSchema>

export const ExtractionListSchema = v.pipe(
  v.array(ExtractionSchema),
  v.metadata({ ref: 'ExtractionList' }),
)

export type ExtractionList = v.InferOutput<typeof ExtractionListSchema>

export const LendingResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Page: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description('The page number for a page, with regard to whole submission.'),
          ),
        ]),
        PageClassification: v.intersect([
          PageClassificationSchema,
          v.pipe(v.any(), v.description('The classifier result for a given page.')),
        ]),
        Extractions: v.intersect([
          ExtractionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of Extraction to hold structured data. e.g. normalized key value pairs instead of raw OCR detections .',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the detections for each page analyzed through the Analyze Lending API.',
    ),
  ),
  v.metadata({ ref: 'LendingResult' }),
)

export type LendingResult = v.InferOutput<typeof LendingResultSchema>

export const LendingResultListSchema = v.pipe(
  v.array(LendingResultSchema),
  v.metadata({ ref: 'LendingResultList' }),
)

export type LendingResultList = v.InferOutput<typeof LendingResultListSchema>

export const GetLendingAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: DocumentMetadataSchema,
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description(' The current status of the lending analysis job.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of lending results.',
          ),
        ),
      ]),
      Results: v.intersect([
        LendingResultListSchema,
        v.pipe(
          v.any(),
          v.description(
            " Holds the information returned by one of AmazonTextract's document analysis operations for the pinstripe.",
          ),
        ),
      ]),
      Warnings: v.intersect([
        WarningsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of warnings that occurred during the lending analysis operation. ',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Returns if the lending analysis job could not be completed. Contains explanation for what error occurred. ',
          ),
        ),
      ]),
      AnalyzeLendingModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The current model version of the Analyze Lending API.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLendingAnalysisResponse' }),
)

export type GetLendingAnalysisResponse = v.InferOutput<typeof GetLendingAnalysisResponseSchema>

export const GetLendingAnalysisRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value that you can specify is 30. If you specify a value greater than 30, a maximum of 30 results is returned. The default value is 30.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete, Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of lending results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetLendingAnalysisRequest' }),
)

export type GetLendingAnalysisRequest = v.InferOutput<typeof GetLendingAnalysisRequestSchema>

export const PageListSchema = v.pipe(v.array(UIntegerSchema), v.metadata({ ref: 'PageList' }))

export type PageList = v.InferOutput<typeof PageListSchema>

export const SplitDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Index: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description('The index for a given document in a DocumentGroup of a specific Type.'),
          ),
        ]),
        Pages: v.intersect([
          PageListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of page numbers for a for a given document, ordered by logical boundary.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the pages of a document, defined by logical boundary.',
    ),
  ),
  v.metadata({ ref: 'SplitDocument' }),
)

export type SplitDocument = v.InferOutput<typeof SplitDocumentSchema>

export const SplitDocumentListSchema = v.pipe(
  v.array(SplitDocumentSchema),
  v.metadata({ ref: 'SplitDocumentList' }),
)

export type SplitDocumentList = v.InferOutput<typeof SplitDocumentListSchema>

export const DetectedSignatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Page: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The page a detected signature was found on.')),
        ]),
      }),
    ),
    v.description('A structure that holds information regarding a detected signature on a page.'),
  ),
  v.metadata({ ref: 'DetectedSignature' }),
)

export type DetectedSignature = v.InferOutput<typeof DetectedSignatureSchema>

export const DetectedSignatureListSchema = v.pipe(
  v.array(DetectedSignatureSchema),
  v.metadata({ ref: 'DetectedSignatureList' }),
)

export type DetectedSignatureList = v.InferOutput<typeof DetectedSignatureListSchema>

export const UndetectedSignatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Page: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The page where a signature was expected but not found.')),
        ]),
      }),
    ),
    v.description(
      'A structure containing information about an undetected signature on a page where it was expected but not found.',
    ),
  ),
  v.metadata({ ref: 'UndetectedSignature' }),
)

export type UndetectedSignature = v.InferOutput<typeof UndetectedSignatureSchema>

export const UndetectedSignatureListSchema = v.pipe(
  v.array(UndetectedSignatureSchema),
  v.metadata({ ref: 'UndetectedSignatureList' }),
)

export type UndetectedSignatureList = v.InferOutput<typeof UndetectedSignatureListSchema>

export const DocumentGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of document that Amazon Textract has detected. See <a href="https://docs.aws.amazon.com/textract/latest/dg/lending-response-objects.html">Analyze Lending Response Objects</a> for a list of all types returned by Textract.',
            ),
          ),
        ]),
        SplitDocuments: v.intersect([
          SplitDocumentListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array that contains information about the pages of a document, defined by logical boundary.',
            ),
          ),
        ]),
        DetectedSignatures: v.intersect([
          DetectedSignatureListSchema,
          v.pipe(
            v.any(),
            v.description('A list of the detected signatures found in a document group.'),
          ),
        ]),
        UndetectedSignatures: v.intersect([
          UndetectedSignatureListSchema,
          v.pipe(
            v.any(),
            v.description('A list of any expected signatures not found in a document group.'),
          ),
        ]),
      }),
    ),
    v.description('Summary information about documents grouped by the same document type.'),
  ),
  v.metadata({ ref: 'DocumentGroup' }),
)

export type DocumentGroup = v.InferOutput<typeof DocumentGroupSchema>

export const DocumentGroupListSchema = v.pipe(
  v.array(DocumentGroupSchema),
  v.metadata({ ref: 'DocumentGroupList' }),
)

export type DocumentGroupList = v.InferOutput<typeof DocumentGroupListSchema>

export const UndetectedDocumentTypeListSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.metadata({ ref: 'UndetectedDocumentTypeList' }),
)

export type UndetectedDocumentTypeList = v.InferOutput<typeof UndetectedDocumentTypeListSchema>

export const LendingSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentGroups: v.intersect([
          DocumentGroupListSchema,
          v.pipe(v.any(), v.description('Contains an array of all DocumentGroup objects.')),
        ]),
        UndetectedDocumentTypes: v.intersect([
          UndetectedDocumentTypeListSchema,
          v.pipe(v.any(), v.description('UndetectedDocumentTypes.')),
        ]),
      }),
    ),
    v.description('Contains information regarding DocumentGroups and UndetectedDocumentTypes.'),
  ),
  v.metadata({ ref: 'LendingSummary' }),
)

export type LendingSummary = v.InferOutput<typeof LendingSummarySchema>

export const GetLendingAnalysisSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      DocumentMetadata: DocumentMetadataSchema,
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description(' The current status of the lending analysis job. ')),
      ]),
      Summary: v.intersect([
        LendingSummarySchema,
        v.pipe(
          v.any(),
          v.description(' Contains summary information for documents grouped by type.'),
        ),
      ]),
      Warnings: v.intersect([
        WarningsSchema,
        v.pipe(
          v.any(),
          v.description('A list of warnings that occurred during the lending analysis operation.'),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns if the lending analysis could not be completed. Contains explanation for what error occurred.',
          ),
        ),
      ]),
      AnalyzeLendingModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current model version of the Analyze Lending API.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLendingAnalysisSummaryResponse' }),
)

export type GetLendingAnalysisSummaryResponse = v.InferOutput<
  typeof GetLendingAnalysisSummaryResponseSchema
>

export const GetLendingAnalysisSummaryRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from StartLendingAnalysis. A <code>JobId</code> value is only valid for 7 days.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetLendingAnalysisSummaryRequest' }),
)

export type GetLendingAnalysisSummaryRequest = v.InferOutput<
  typeof GetLendingAnalysisSummaryRequestSchema
>

export const StartDocumentAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the document text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartDocumentAnalysisResponse' }),
)

export type StartDocumentAnalysisResponse = v.InferOutput<
  typeof StartDocumentAnalysisResponseSchema
>

export const DocumentLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Object: v.intersect([
          S3ObjectSchema,
          v.pipe(v.any(), v.description('The Amazon S3 bucket that contains the input document.')),
        ]),
      }),
    ),
    v.description(
      "<p>The Amazon S3 bucket that contains the document to be processed. It's used by asynchronous operations.</p> <p>The input document can be an image file in JPEG or PNG format. It can also be a file in PDF format.</p>",
    ),
  ),
  v.metadata({ ref: 'DocumentLocation' }),
)

export type DocumentLocation = v.InferOutput<typeof DocumentLocationSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const JobTagSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-:]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'JobTag' }),
)

export type JobTag = v.InferOutput<typeof JobTagSchema>

export const SNSTopicArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(^arn:([a-z\d-]+):sns:[a-zA-Z\d-]{1,20}:\w{12}:.+$)/),
    v.minCodePoints(20),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'SNSTopicArn' }),
)

export type SNSTopicArn = v.InferOutput<typeof SNSTopicArnSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:([a-z\d-]+):iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const NotificationChannelSchema = v.pipe(
  v.pipe(
    v.object({
      SNSTopicArn: v.intersect([
        SNSTopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic that Amazon Textract posts the completion status to.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that gives Amazon Textract publishing permissions to the Amazon SNS topic. ',
          ),
        ),
      ]),
    }),
    v.description(
      'The Amazon Simple Notification Service (Amazon SNS) topic to which Amazon Textract publishes the completion status of an asynchronous document operation. ',
    ),
  ),
  v.metadata({ ref: 'NotificationChannel' }),
)

export type NotificationChannel = v.InferOutput<typeof NotificationChannelSchema>

export const OutputConfigSchema = v.pipe(
  v.pipe(
    v.object({
      S3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The name of the bucket your output will go to.')),
      ]),
      S3Prefix: v.optional(
        v.intersect([
          S3ObjectNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The prefix of the object key that the output will be saved to. When not enabled, the prefix will be “textract_output".',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Sets whether or not your output will go to a user created bucket. Used to set the name of the bucket, and the prefix on the output file.</p> <p> <code>OutputConfig</code> is an optional parameter which lets you adjust where your output will be placed. By default, Amazon Textract will store the results internally and can only be accessed by the Get API operations. With <code>OutputConfig</code> enabled, you can set the name of the bucket the output will be sent to the file prefix of the results where you can download your results. Additionally, you can set the <code>KMSKeyID</code> parameter to a customer master key (CMK) to encrypt your output. Without this parameter set Amazon Textract will encrypt server-side using the AWS managed CMK for Amazon S3.</p> <p>Decryption of Customer Content is necessary for processing of the documents by Amazon Textract. If your account is opted out under an AI services opt out policy then all unencrypted Customer Content is immediately and permanently deleted after the Customer Content has been processed by the service. No copy of of the output is retained by Amazon Textract. For information about how to opt out, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html"> Managing AI services opt-out policy. </a> </p> <p>For more information on data privacy, see the <a href="https://aws.amazon.com/compliance/data-privacy-faq/">Data Privacy FAQ</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'OutputConfig' }),
)

export type OutputConfig = v.InferOutput<typeof OutputConfigSchema>

export const KMSKeyIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'KMSKeyId' }),
)

export type KMSKeyId = v.InferOutput<typeof KMSKeyIdSchema>

export const StartDocumentAnalysisRequestSchema = v.pipe(
  v.object({
    DocumentLocation: v.intersect([
      DocumentLocationSchema,
      v.pipe(v.any(), v.description('The location of the document to be processed.')),
    ]),
    FeatureTypes: v.intersect([
      FeatureTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. To perform both types of analysis, add TABLES and FORMS to <code>FeatureTypes</code>. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartDocumentAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
          ),
        ),
      ]),
    ),
    OutputConfig: v.optional(
      v.intersect([
        OutputConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the GetDocumentAnalysis operation.',
          ),
        ),
      ]),
    ),
    KMSKeyId: v.optional(
      v.intersect([
        KMSKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
          ),
        ),
      ]),
    ),
    QueriesConfig: v.optional(QueriesConfigSchema),
  }),
  v.metadata({ ref: 'StartDocumentAnalysisRequest' }),
)

export type StartDocumentAnalysisRequest = v.InferOutput<typeof StartDocumentAnalysisRequestSchema>

export const IdempotentParameterMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotentParameterMismatchException' }),
)

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const StartDocumentTextDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the text detection job for the document. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartDocumentTextDetectionResponse' }),
)

export type StartDocumentTextDetectionResponse = v.InferOutput<
  typeof StartDocumentTextDetectionResponseSchema
>

export const StartDocumentTextDetectionRequestSchema = v.pipe(
  v.object({
    DocumentLocation: v.intersect([
      DocumentLocationSchema,
      v.pipe(v.any(), v.description('The location of the document to be processed.')),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
          ),
        ),
      ]),
    ),
    OutputConfig: v.optional(
      v.intersect([
        OutputConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets if the output will go to a customer defined bucket. By default Amazon Textract will save the results internally to be accessed with the GetDocumentTextDetection operation.',
          ),
        ),
      ]),
    ),
    KMSKeyId: v.optional(
      v.intersect([
        KMSKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartDocumentTextDetectionRequest' }),
)

export type StartDocumentTextDetectionRequest = v.InferOutput<
  typeof StartDocumentTextDetectionRequestSchema
>

export const StartExpenseAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartExpenseAnalysisResponse' }),
)

export type StartExpenseAnalysisResponse = v.InferOutput<typeof StartExpenseAnalysisResponseSchema>

export const StartExpenseAnalysisRequestSchema = v.pipe(
  v.object({
    DocumentLocation: v.intersect([
      DocumentLocationSchema,
      v.pipe(v.any(), v.description('The location of the document to be processed.')),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a> ',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
          ),
        ),
      ]),
    ),
    OutputConfig: v.optional(
      v.intersect([
        OutputConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the <code>GetExpenseAnalysis</code> operation.',
          ),
        ),
      ]),
    ),
    KMSKeyId: v.optional(
      v.intersect([
        KMSKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartExpenseAnalysisRequest' }),
)

export type StartExpenseAnalysisRequest = v.InferOutput<typeof StartExpenseAnalysisRequestSchema>

export const StartLendingAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartLendingAnalysisResponse' }),
)

export type StartLendingAnalysisResponse = v.InferOutput<typeof StartLendingAnalysisResponseSchema>

export const StartLendingAnalysisRequestSchema = v.pipe(
  v.object({
    DocumentLocation: DocumentLocationSchema,
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartLendingAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-sync.html">Calling Amazon Textract Asynchronous Operations</a>.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that you specify to be included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(NotificationChannelSchema),
    OutputConfig: v.optional(OutputConfigSchema),
    KMSKeyId: v.optional(
      v.intersect([
        KMSKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side, using SSE-S3. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartLendingAnalysisRequest' }),
)

export type StartLendingAnalysisRequest = v.InferOutput<typeof StartLendingAnalysisRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
