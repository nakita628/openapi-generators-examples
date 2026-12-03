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

export const UIntegerSchema = Type.Integer({ ref: 'UInteger', minimum: 0 })

export type UInteger = Static<typeof UIntegerSchema>

export const DocumentMetadataSchema = Type.Object(
  {
    Pages: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The number of pages that are detected in the document.' }),
      ]),
    ),
  },
  { ref: 'DocumentMetadata', description: 'Information about the input document.' },
)

export type DocumentMetadata = Static<typeof DocumentMetadataSchema>

export const BlockTypeSchema = Type.Union(
  [
    Type.Literal('KEY_VALUE_SET'),
    Type.Literal('PAGE'),
    Type.Literal('LINE'),
    Type.Literal('WORD'),
    Type.Literal('TABLE'),
    Type.Literal('CELL'),
    Type.Literal('SELECTION_ELEMENT'),
    Type.Literal('MERGED_CELL'),
    Type.Literal('TITLE'),
    Type.Literal('QUERY'),
    Type.Literal('QUERY_RESULT'),
    Type.Literal('SIGNATURE'),
    Type.Literal('TABLE_TITLE'),
    Type.Literal('TABLE_FOOTER'),
  ],
  { ref: 'BlockType' },
)

export type BlockType = Static<typeof BlockTypeSchema>

export const PercentSchema = Type.Number({ ref: 'Percent', minimum: 0, maximum: 100 })

export type Percent = Static<typeof PercentSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const TextTypeSchema = Type.Union([Type.Literal('HANDWRITING'), Type.Literal('PRINTED')], {
  ref: 'TextType',
})

export type TextType = Static<typeof TextTypeSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const BoundingBoxSchema = Type.Object(
  {
    Width: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The width of the bounding box as a ratio of the overall document page width.',
        }),
      ]),
    ),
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
  },
  {
    ref: 'BoundingBox',
    description:
      '<p>The bounding box around the detected page, text, key-value pair, table, table cell, or selection element on a document page. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall document page size. For example, if the input image is 700 x 200 pixels, and the top-left coordinate of the bounding box is 350 x 50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall document page dimension. For example, if the document page size is 700 x 200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p>',
  },
)

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const PointSchema = Type.Object(
  {
    X: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'The value of the X coordinate for a point on a <code>Polygon</code>.',
        }),
      ]),
    ),
    Y: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'The value of the Y coordinate for a point on a <code>Polygon</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Point',
    description:
      '<p>The X and Y coordinates of a point on a document page. The X and Y values that are returned are ratios of the overall document page size. For example, if the input document is 700 x 200 and the operation returns X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the document page.</p> <p>An array of <code>Point</code> objects, <code>Polygon</code>, is returned by <a>DetectDocumentText</a>. <code>Polygon</code> represents a fine-grained polygon around detected text. For more information, see Geometry in the Amazon Textract Developer Guide. </p>',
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
      'Information about where the following items are located on a document page: detected page, text, key-value pairs, tables, table cells, and selection elements.',
  },
)

export type Geometry = Static<typeof GeometrySchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', pattern: '.*\\S.*' })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const RelationshipTypeSchema = Type.Union(
  [
    Type.Literal('VALUE'),
    Type.Literal('CHILD'),
    Type.Literal('COMPLEX_FEATURES'),
    Type.Literal('MERGED_CELL'),
    Type.Literal('TITLE'),
    Type.Literal('ANSWER'),
    Type.Literal('TABLE'),
    Type.Literal('TABLE_TITLE'),
    Type.Literal('TABLE_FOOTER'),
  ],
  { ref: 'RelationshipType' },
)

export type RelationshipType = Static<typeof RelationshipTypeSchema>

export const IdListSchema = Type.Array(NonEmptyStringSchema, { ref: 'IdList' })

export type IdList = Static<typeof IdListSchema>

export const RelationshipSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        RelationshipTypeSchema,
        Type.Any({
          description:
            "<p>The type of relationship between the blocks in the IDs array and the current block. The following list describes the relationship types that can be returned. </p> <ul> <li> <p> <i>VALUE</i> - A list that contains the ID of the VALUE block that's associated with the KEY of a key-value pair.</p> </li> <li> <p> <i>CHILD</i> - A list of IDs that identify blocks found within the current block object. For example, WORD blocks have a CHILD relationship to the LINE block type.</p> </li> <li> <p> <i>MERGED_CELL</i> - A list of IDs that identify each of the MERGED_CELL block types in a table.</p> </li> <li> <p> <i>ANSWER</i> - A list that contains the ID of the QUERY_RESULT block that’s associated with the corresponding QUERY block. </p> </li> <li> <p> <i>TABLE</i> - A list of IDs that identify associated TABLE block types. </p> </li> <li> <p> <i>TABLE_TITLE</i> - A list that contains the ID for the TABLE_TITLE block type in a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - A list of IDs that identify the TABLE_FOOTER block types in a table. </p> </li> </ul>",
        }),
      ]),
    ),
    Ids: Type.Optional(
      Type.Intersect([
        IdListSchema,
        Type.Any({
          description:
            'An array of IDs for related blocks. You can get the type of the relationship from the <code>Type</code> element.',
        }),
      ]),
    ),
  },
  {
    ref: 'Relationship',
    description:
      '<p>Information about how blocks are related to each other. A <code>Block</code> object contains 0 or more <code>Relation</code> objects in a list, <code>Relationships</code>. For more information, see <a>Block</a>.</p> <p>The <code>Type</code> element provides the type of the relationship for all blocks in the <code>IDs</code> array. </p>',
  },
)

export type Relationship = Static<typeof RelationshipSchema>

export const RelationshipListSchema = Type.Array(RelationshipSchema, { ref: 'RelationshipList' })

export type RelationshipList = Static<typeof RelationshipListSchema>

export const EntityTypeSchema = Type.Union(
  [
    Type.Literal('KEY'),
    Type.Literal('VALUE'),
    Type.Literal('COLUMN_HEADER'),
    Type.Literal('TABLE_TITLE'),
    Type.Literal('TABLE_FOOTER'),
    Type.Literal('TABLE_SECTION_TITLE'),
    Type.Literal('TABLE_SUMMARY'),
    Type.Literal('STRUCTURED_TABLE'),
    Type.Literal('SEMI_STRUCTURED_TABLE'),
  ],
  { ref: 'EntityType' },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const EntityTypesSchema = Type.Array(EntityTypeSchema, { ref: 'EntityTypes' })

export type EntityTypes = Static<typeof EntityTypesSchema>

export const SelectionStatusSchema = Type.Union(
  [Type.Literal('SELECTED'), Type.Literal('NOT_SELECTED')],
  { ref: 'SelectionStatus' },
)

export type SelectionStatus = Static<typeof SelectionStatusSchema>

export const QueryInputSchema = Type.String({
  ref: 'QueryInput',
  pattern: '^[a-zA-Z0-9\\s!"\\#\\$%\'&\\(\\)\\*\\+\\,\\-\\./:;=\\?@\\[\\\\\\]\\^_`\\{\\|\\}~><]+$',
  minLength: 1,
  maxLength: 200,
})

export type QueryInput = Static<typeof QueryInputSchema>

export const QueryPageSchema = Type.String({
  ref: 'QueryPage',
  pattern: '^[0-9\\*\\-]+$',
  minLength: 1,
  maxLength: 9,
})

export type QueryPage = Static<typeof QueryPageSchema>

export const QueryPagesSchema = Type.Array(QueryPageSchema, { ref: 'QueryPages', minItems: 1 })

export type QueryPages = Static<typeof QueryPagesSchema>

export const QuerySchema = Type.Object(
  {
    Text: Type.Intersect([
      QueryInputSchema,
      Type.Any({
        description:
          'Question that Amazon Textract will apply to the document. An example would be "What is the customer\'s SSN?"',
      }),
    ]),
    Alias: Type.Optional(
      Type.Intersect([
        QueryInputSchema,
        Type.Any({ description: 'Alias attached to the query, for ease of location.' }),
      ]),
    ),
    Pages: Type.Optional(
      Type.Intersect([
        QueryPagesSchema,
        Type.Any({
          description:
            '<p>Pages is a parameter that the user inputs to specify which pages to apply a query to. The following is a list of rules for using this parameter.</p> <ul> <li> <p>If a page is not specified, it is set to <code>["1"]</code> by default.</p> </li> <li> <p>The following characters are allowed in the parameter\'s string: <code>0 1 2 3 4 5 6 7 8 9 - *</code>. No whitespace is allowed.</p> </li> <li> <p>When using * to indicate all pages, it must be the only element in the list.</p> </li> <li> <p>You can use page intervals, such as <code>[“1-3”, “1-1”, “4-*”]</code>. Where <code>*</code> indicates last page of document.</p> </li> <li> <p>Specified pages must be greater than 0 and less than or equal to the number of pages in the document.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'Query',
    description:
      'Each query contains the question you want to ask in the Text and the alias you want to associate.',
  },
)

export type Query = Static<typeof QuerySchema>

export const BlockSchema = Type.Object(
  {
    BlockType: Type.Optional(
      Type.Intersect([
        BlockTypeSchema,
        Type.Any({
          description:
            "<p>The type of text item that's recognized. In operations for text detection, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of the LINE <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>WORD</i> - A word detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> </ul> <p>In text analysis operations, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of child <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>KEY_VALUE_SET</i> - Stores the KEY and VALUE <code>Block</code> objects for linked text that's detected on a document page. Use the <code>EntityType</code> field to determine if a KEY_VALUE_SET object is a KEY <code>Block</code> object or a VALUE <code>Block</code> object. </p> </li> <li> <p> <i>WORD</i> - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> <li> <p> <i>TABLE</i> - A table that's detected on a document page. A table is grid-based information with two or more rows or columns, with a cell span of one row and one column each. </p> </li> <li> <p> <i>TABLE_TITLE</i> - The title of a table. A title is typically a line of text above or below a table, or embedded as the first row of a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - The footer associated with a table. A footer is typically a line or lines of text below a table or embedded as the last row of a table. </p> </li> <li> <p> <i>CELL</i> - A cell within a detected table. The cell is the parent of the block that contains the text in the cell.</p> </li> <li> <p> <i>MERGED_CELL</i> - A cell in a table whose content spans more than one row or column. The <code>Relationships</code> array for this cell contain data from individual cells.</p> </li> <li> <p> <i>SELECTION_ELEMENT</i> - A selection element such as an option button (radio button) or a check box that's detected on a document page. Use the value of <code>SelectionStatus</code> to determine the status of the selection element.</p> </li> <li> <p> <i>SIGNATURE</i> - The location and confidene score of a signature detected on a document page. Can be returned as part of a Key-Value pair or a detected cell.</p> </li> <li> <p> <i>QUERY</i> - A question asked during the call of AnalyzeDocument. Contains an alias and an ID that attaches it to its answer.</p> </li> <li> <p> <i>QUERY_RESULT</i> - A response to a question asked during the call of analyze document. Comes with an alias and ID for ease of locating in a response. Also contains location and confidence score.</p> </li> </ul>",
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence score that Amazon Textract has in the accuracy of the recognized text and the accuracy of the geometry points around the recognized text.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The word or line of text that's recognized by Amazon Textract. ",
        }),
      ]),
    ),
    TextType: Type.Optional(
      Type.Intersect([
        TextTypeSchema,
        Type.Any({
          description:
            'The kind of text that Amazon Textract has detected. Can check for handwritten text and printed text.',
        }),
      ]),
    ),
    RowIndex: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            "The row in which a table cell is located. The first row position is 1. <code>RowIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
        }),
      ]),
    ),
    ColumnIndex: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            "The column in which a table cell appears. The first column position is 1. <code>ColumnIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
        }),
      ]),
    ),
    RowSpan: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            "The number of rows that a table cell spans. <code>RowSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
        }),
      ]),
    ),
    ColumnSpan: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            "The number of columns that a table cell spans. <code>ColumnSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>. ",
        }),
      ]),
    ),
    Geometry: Type.Optional(
      Type.Intersect([
        GeometrySchema,
        Type.Any({
          description:
            'The location of the recognized text on the image. It includes an axis-aligned, coarse bounding box that surrounds the text, and a finer-grain polygon for more accurate spatial information. ',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The identifier for the recognized text. The identifier is only unique for a single operation. ',
        }),
      ]),
    ),
    Relationships: Type.Optional(
      Type.Intersect([
        RelationshipListSchema,
        Type.Any({
          description:
            "A list of relationship objects that describe how blocks are related to each other. For example, a LINE block object contains a CHILD relationship type with the WORD blocks that make up the line of text. There aren't Relationship objects in the list for relationships that don't exist, such as when the current block has no child blocks.",
        }),
      ]),
    ),
    EntityTypes: Type.Optional(
      Type.Intersect([
        EntityTypesSchema,
        Type.Any({
          description:
            "<p>The type of entity. </p> <p>The following entity types can be returned by FORMS analysis:</p> <ul> <li> <p> <i>KEY</i> - An identifier for a field on the document.</p> </li> <li> <p> <i>VALUE</i> - The field text.</p> </li> </ul> <p>The following entity types can be returned by TABLES analysis:</p> <ul> <li> <p> <i>COLUMN_HEADER</i> - Identifies a cell that is a header of a column. </p> </li> <li> <p> <i>TABLE_TITLE</i> - Identifies a cell that is a title within the table. </p> </li> <li> <p> <i>TABLE_SECTION_TITLE</i> - Identifies a cell that is a title of a section within a table. A section title is a cell that typically spans an entire row above a section. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - Identifies a cell that is a footer of a table. </p> </li> <li> <p> <i>TABLE_SUMMARY</i> - Identifies a summary cell of a table. A summary cell can be a row of a table or an additional, smaller table that contains summary information for another table. </p> </li> <li> <p> <i>STRUCTURED_TABLE </i> - Identifies a table with column headers where the content of each row corresponds to the headers. </p> </li> <li> <p> <i>SEMI_STRUCTURED_TABLE</i> - Identifies a non-structured table. </p> </li> </ul> <p> <code>EntityTypes</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.</p>",
        }),
      ]),
    ),
    SelectionStatus: Type.Optional(
      Type.Intersect([
        SelectionStatusSchema,
        Type.Any({
          description:
            'The selection status of a selection element, such as an option button or check box. ',
        }),
      ]),
    ),
    Page: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'The page on which a block was detected. <code>Page</code> is returned by synchronous and asynchronous operations. Page values greater than 1 are only returned for multipage documents that are in PDF or TIFF format. A scanned image (JPEG/PNG) provided to an asynchronous operation, even if it contains multiple document pages, is considered a single-page document. This means that for scanned images the value of <code>Page</code> is always 1. Synchronous operations will also return a <code>Page</code> value of 1 because every input document is considered to be a single-page document.',
        }),
      ]),
    ),
    Query: Type.Optional(Type.Intersect([QuerySchema, Type.Any({ description: '<p/>' })])),
  },
  {
    ref: 'Block',
    description:
      '<p>A <code>Block</code> represents items that are recognized in a document within a group of pixels close to each other. The information returned in a <code>Block</code> object depends on the type of operation. In text detection for documents (for example <a>DetectDocumentText</a>), you get information about the detected words and lines of text. In text analysis (for example <a>AnalyzeDocument</a>), you can also get information about the fields, tables, and selection elements that are detected in the document.</p> <p>An array of <code>Block</code> objects is returned by both synchronous and asynchronous operations. In synchronous operations, such as <a>DetectDocumentText</a>, the array of <code>Block</code> objects is the entire set of results. In asynchronous operations, such as <a>GetDocumentAnalysis</a>, the array is returned over one or more responses.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/how-it-works.html">How Amazon Textract Works</a>.</p>',
  },
)

export type Block = Static<typeof BlockSchema>

export const BlockListSchema = Type.Array(BlockSchema, { ref: 'BlockList' })

export type BlockList = Static<typeof BlockListSchema>

export const HumanLoopArnSchema = Type.String({ ref: 'HumanLoopArn', maxLength: 256 })

export type HumanLoopArn = Static<typeof HumanLoopArnSchema>

export const HumanLoopActivationReasonSchema = Type.String({ ref: 'HumanLoopActivationReason' })

export type HumanLoopActivationReason = Static<typeof HumanLoopActivationReasonSchema>

export const HumanLoopActivationReasonsSchema = Type.Array(HumanLoopActivationReasonSchema, {
  ref: 'HumanLoopActivationReasons',
  minItems: 1,
})

export type HumanLoopActivationReasons = Static<typeof HumanLoopActivationReasonsSchema>

export const HumanLoopActivationConditionsEvaluationResultsSchema = Type.String({
  ref: 'HumanLoopActivationConditionsEvaluationResults',
  maxLength: 10240,
})

export type HumanLoopActivationConditionsEvaluationResults = Static<
  typeof HumanLoopActivationConditionsEvaluationResultsSchema
>

export const HumanLoopActivationOutputSchema = Type.Object(
  {
    HumanLoopArn: Type.Optional(
      Type.Intersect([
        HumanLoopArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the HumanLoop created.' }),
      ]),
    ),
    HumanLoopActivationReasons: Type.Optional(
      Type.Intersect([
        HumanLoopActivationReasonsSchema,
        Type.Any({ description: 'Shows if and why human review was needed.' }),
      ]),
    ),
    HumanLoopActivationConditionsEvaluationResults: Type.Optional(
      Type.Intersect([
        HumanLoopActivationConditionsEvaluationResultsSchema,
        Type.Any({
          description:
            'Shows the result of condition evaluations, including those conditions which activated a human review.',
        }),
      ]),
    ),
  },
  {
    ref: 'HumanLoopActivationOutput',
    description:
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
  },
)

export type HumanLoopActivationOutput = Static<typeof HumanLoopActivationOutputSchema>

export const AnalyzeDocumentResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({
          description: 'Metadata about the analyzed document. An example is the number of pages.',
        }),
      ]),
    ),
    Blocks: Type.Optional(
      Type.Intersect([
        BlockListSchema,
        Type.Any({
          description: 'The items that are detected and analyzed by <code>AnalyzeDocument</code>.',
        }),
      ]),
    ),
    HumanLoopActivationOutput: Type.Optional(
      Type.Intersect([
        HumanLoopActivationOutputSchema,
        Type.Any({ description: 'Shows the results of the human in the loop evaluation.' }),
      ]),
    ),
    AnalyzeDocumentModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the model used to analyze the document.' }),
      ]),
    ),
  },
  { ref: 'AnalyzeDocumentResponse' },
)

export type AnalyzeDocumentResponse = Static<typeof AnalyzeDocumentResponseSchema>

export const ImageBlobSchema = Type.String({ ref: 'ImageBlob', minLength: 1, maxLength: 10485760 })

export type ImageBlob = Static<typeof ImageBlobSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 3,
  maxLength: 255,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3ObjectNameSchema = Type.String({
  ref: 'S3ObjectName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectName = Static<typeof S3ObjectNameSchema>

export const S3ObjectVersionSchema = Type.String({
  ref: 'S3ObjectVersion',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectVersion = Static<typeof S3ObjectVersionSchema>

export const S3ObjectSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description:
            'The name of the S3 bucket. Note that the # character is not valid in the file name.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        S3ObjectNameSchema,
        Type.Any({
          description:
            'The file name of the input document. Synchronous operations can use image files that are in JPEG or PNG format. Asynchronous operations also support PDF and TIFF format files.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description: 'If the bucket has versioning enabled, you can specify the object version. ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Object',
    description:
      '<p>The S3 bucket name and file name that identifies the document.</p> <p>The AWS Region for the S3 bucket that contains the document must match the Region that you use for Amazon Textract operations.</p> <p>For Amazon Textract to process a file in an S3 bucket, the user must have permission to access the S3 bucket and file. </p>',
  },
)

export type S3Object = Static<typeof S3ObjectSchema>

export const DocumentSchema = Type.Object(
  {
    Bytes: Type.Optional(
      Type.Intersect([
        ImageBlobSchema,
        Type.Any({
          description:
            "<p>A blob of base64-encoded document bytes. The maximum size of a document that's provided in a blob of bytes is 5 MB. The document bytes must be in PNG or JPEG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. </p>",
        }),
      ]),
    ),
    S3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({
          description:
            "Identifies an S3 object as the document source. The maximum size of a document that's stored in an S3 bucket is 5 MB.",
        }),
      ]),
    ),
  },
  {
    ref: 'Document',
    description:
      "<p>The input document, either as bytes or as an S3 object.</p> <p>You pass image bytes to an Amazon Textract API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass a document loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64 encoded. Your code might not need to encode document file bytes if you're using an AWS SDK to call Amazon Textract API operations. </p> <p>You pass images stored in an S3 bucket to an Amazon Textract API operation by using the <code>S3Object</code> property. Documents stored in an S3 bucket don't need to be base64 encoded.</p> <p>The AWS Region for the S3 bucket that contains the S3 object must match the AWS Region that you use for Amazon Textract operations.</p> <p>If you use the AWS CLI to call Amazon Textract operations, passing image bytes using the Bytes property isn't supported. You must first upload the document to an Amazon S3 bucket, and then call the operation using the S3Object property.</p> <p>For Amazon Textract to process an S3 object, the user must have permission to access the S3 object. </p>",
  },
)

export type Document = Static<typeof DocumentSchema>

export const FeatureTypeSchema = Type.Union(
  [
    Type.Literal('TABLES'),
    Type.Literal('FORMS'),
    Type.Literal('QUERIES'),
    Type.Literal('SIGNATURES'),
  ],
  { ref: 'FeatureType' },
)

export type FeatureType = Static<typeof FeatureTypeSchema>

export const FeatureTypesSchema = Type.Array(FeatureTypeSchema, { ref: 'FeatureTypes' })

export type FeatureTypes = Static<typeof FeatureTypesSchema>

export const HumanLoopNameSchema = Type.String({
  ref: 'HumanLoopName',
  pattern: '^[a-z0-9](-*[a-z0-9])*',
  minLength: 1,
  maxLength: 63,
})

export type HumanLoopName = Static<typeof HumanLoopNameSchema>

export const FlowDefinitionArnSchema = Type.String({ ref: 'FlowDefinitionArn', maxLength: 256 })

export type FlowDefinitionArn = Static<typeof FlowDefinitionArnSchema>

export const ContentClassifierSchema = Type.Union(
  [Type.Literal('FreeOfPersonallyIdentifiableInformation'), Type.Literal('FreeOfAdultContent')],
  { ref: 'ContentClassifier' },
)

export type ContentClassifier = Static<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = Type.Array(ContentClassifierSchema, {
  ref: 'ContentClassifiers',
  maxItems: 256,
})

export type ContentClassifiers = Static<typeof ContentClassifiersSchema>

export const HumanLoopDataAttributesSchema = Type.Object(
  {
    ContentClassifiers: Type.Optional(
      Type.Intersect([
        ContentClassifiersSchema,
        Type.Any({
          description:
            'Sets whether the input image is free of personally identifiable information or adult content.',
        }),
      ]),
    ),
  },
  {
    ref: 'HumanLoopDataAttributes',
    description:
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information and adult content. ',
  },
)

export type HumanLoopDataAttributes = Static<typeof HumanLoopDataAttributesSchema>

export const HumanLoopConfigSchema = Type.Object(
  {
    HumanLoopName: Type.Intersect([
      HumanLoopNameSchema,
      Type.Any({
        description:
          'The name of the human workflow used for this image. This should be kept unique within a region.',
      }),
    ]),
    FlowDefinitionArn: Type.Intersect([
      FlowDefinitionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow definition.' }),
    ]),
    DataAttributes: Type.Optional(
      Type.Intersect([
        HumanLoopDataAttributesSchema,
        Type.Any({ description: 'Sets attributes of the input data.' }),
      ]),
    ),
  },
  {
    ref: 'HumanLoopConfig',
    description:
      'Sets up the human review workflow the document will be sent to if one of the conditions is met. You can also set certain attributes of the image before review. ',
  },
)

export type HumanLoopConfig = Static<typeof HumanLoopConfigSchema>

export const QueriesSchema = Type.Array(QuerySchema, { ref: 'Queries', minItems: 1 })

export type Queries = Static<typeof QueriesSchema>

export const QueriesConfigSchema = Type.Object(
  { Queries: Type.Intersect([QueriesSchema, Type.Any({ description: '<p/>' })]) },
  { ref: 'QueriesConfig', description: '<p/>' },
)

export type QueriesConfig = Static<typeof QueriesConfigSchema>

export const AnalyzeDocumentRequestSchema = Type.Object(
  {
    Document: Type.Intersect([
      DocumentSchema,
      Type.Any({
        description:
          "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG, PNG, PDF, or TIFF format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
      }),
    ]),
    FeatureTypes: Type.Intersect([
      FeatureTypesSchema,
      Type.Any({
        description:
          "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. Add SIGNATURES to return the locations of detected signatures. To perform both forms and table analysis, add TABLES and FORMS to <code>FeatureTypes</code>. To detect signatures within form data and table data, add SIGNATURES to either TABLES or FORMS. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
      }),
    ]),
    HumanLoopConfig: Type.Optional(
      Type.Intersect([
        HumanLoopConfigSchema,
        Type.Any({
          description:
            'Sets the configuration for the human in the loop workflow for analyzing documents.',
        }),
      ]),
    ),
    QueriesConfig: Type.Optional(
      Type.Intersect([
        QueriesConfigSchema,
        Type.Any({
          description:
            'Contains Queries and the alias for those Queries, as determined by the input. ',
        }),
      ]),
    ),
  },
  { ref: 'AnalyzeDocumentRequest' },
)

export type AnalyzeDocumentRequest = Static<typeof AnalyzeDocumentRequestSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const InvalidS3ObjectExceptionSchema = Type.Any({ ref: 'InvalidS3ObjectException' })

export type InvalidS3ObjectException = Static<typeof InvalidS3ObjectExceptionSchema>

export const UnsupportedDocumentExceptionSchema = Type.Any({ ref: 'UnsupportedDocumentException' })

export type UnsupportedDocumentException = Static<typeof UnsupportedDocumentExceptionSchema>

export const DocumentTooLargeExceptionSchema = Type.Any({ ref: 'DocumentTooLargeException' })

export type DocumentTooLargeException = Static<typeof DocumentTooLargeExceptionSchema>

export const BadDocumentExceptionSchema = Type.Any({ ref: 'BadDocumentException' })

export type BadDocumentException = Static<typeof BadDocumentExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ProvisionedThroughputExceededExceptionSchema = Type.Any({
  ref: 'ProvisionedThroughputExceededException',
})

export type ProvisionedThroughputExceededException = Static<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const HumanLoopQuotaExceededExceptionSchema = Type.Any({
  ref: 'HumanLoopQuotaExceededException',
})

export type HumanLoopQuotaExceededException = Static<typeof HumanLoopQuotaExceededExceptionSchema>

export const ExpenseTypeSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The word or line of text detected by Amazon Textract.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'The confidence of accuracy, as a percentage.' }),
      ]),
    ),
  },
  {
    ref: 'ExpenseType',
    description: 'An object used to store information about the Type detected by Amazon Textract.',
  },
)

export type ExpenseType = Static<typeof ExpenseTypeSchema>

export const ExpenseDetectionSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The word or line of text recognized by Amazon Textract' }),
      ]),
    ),
    Geometry: Type.Optional(GeometrySchema),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'The confidence in detection, as a percentage' }),
      ]),
    ),
  },
  {
    ref: 'ExpenseDetection',
    description:
      'An object used to store information about the Value or Label detected by Amazon Textract.',
  },
)

export type ExpenseDetection = Static<typeof ExpenseDetectionSchema>

export const ExpenseCurrencySchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Currency code for detected currency. the current supported codes are:</p> <ul> <li> <p>USD</p> </li> <li> <p>EUR</p> </li> <li> <p>GBP</p> </li> <li> <p>CAD</p> </li> <li> <p>INR</p> </li> <li> <p>JPY</p> </li> <li> <p>CHF</p> </li> <li> <p>AUD</p> </li> <li> <p>CNY</p> </li> <li> <p>BZR</p> </li> <li> <p>SEK</p> </li> <li> <p>HKD</p> </li> </ul>',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Percentage confideence in the detected currency.' }),
      ]),
    ),
  },
  { ref: 'ExpenseCurrency', description: 'Returns the kind of currency detected.' },
)

export type ExpenseCurrency = Static<typeof ExpenseCurrencySchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const ExpenseGroupPropertySchema = Type.Object(
  {
    Types: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'Informs you on whether the expense group is a name or an address.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides a group Id number, which will be the same for each in the group.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExpenseGroupProperty',
    description:
      'Shows the group that a certain key belongs to. This helps differentiate between names and addresses for different organizations, that can be hard to determine via JSON response.',
  },
)

export type ExpenseGroupProperty = Static<typeof ExpenseGroupPropertySchema>

export const ExpenseGroupPropertyListSchema = Type.Array(ExpenseGroupPropertySchema, {
  ref: 'ExpenseGroupPropertyList',
})

export type ExpenseGroupPropertyList = Static<typeof ExpenseGroupPropertyListSchema>

export const ExpenseFieldSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ExpenseTypeSchema,
        Type.Any({
          description:
            'The implied label of a detected element. Present alongside LabelDetection for explicit elements.',
        }),
      ]),
    ),
    LabelDetection: Type.Optional(
      Type.Intersect([
        ExpenseDetectionSchema,
        Type.Any({ description: 'The explicitly stated label of a detected element.' }),
      ]),
    ),
    ValueDetection: Type.Optional(
      Type.Intersect([
        ExpenseDetectionSchema,
        Type.Any({
          description:
            'The value of a detected element. Present in explicit and implicit elements.',
        }),
      ]),
    ),
    PageNumber: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The page number the value was detected on.' }),
      ]),
    ),
    Currency: Type.Optional(
      Type.Intersect([
        ExpenseCurrencySchema,
        Type.Any({
          description:
            'Shows the kind of currency, both the code and confidence associated with any monatary value detected.',
        }),
      ]),
    ),
    GroupProperties: Type.Optional(
      Type.Intersect([
        ExpenseGroupPropertyListSchema,
        Type.Any({
          description:
            "Shows which group a response object belongs to, such as whether an address line belongs to the vendor's address or the recipent's address.",
        }),
      ]),
    ),
  },
  {
    ref: 'ExpenseField',
    description:
      'Breakdown of detected information, seperated into the catagories Type, LabelDetection, and ValueDetection',
  },
)

export type ExpenseField = Static<typeof ExpenseFieldSchema>

export const ExpenseFieldListSchema = Type.Array(ExpenseFieldSchema, { ref: 'ExpenseFieldList' })

export type ExpenseFieldList = Static<typeof ExpenseFieldListSchema>

export const LineItemFieldsSchema = Type.Object(
  {
    LineItemExpenseFields: Type.Optional(
      Type.Intersect([
        ExpenseFieldListSchema,
        Type.Any({
          description: 'ExpenseFields used to show information from detected lines on a table.',
        }),
      ]),
    ),
  },
  {
    ref: 'LineItemFields',
    description:
      "A structure that holds information about the different lines found in a document's tables.",
  },
)

export type LineItemFields = Static<typeof LineItemFieldsSchema>

export const LineItemListSchema = Type.Array(LineItemFieldsSchema, { ref: 'LineItemList' })

export type LineItemList = Static<typeof LineItemListSchema>

export const LineItemGroupSchema = Type.Object(
  {
    LineItemGroupIndex: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'The number used to identify a specific table in a document. The first table encountered will have a LineItemGroupIndex of 1, the second 2, etc.',
        }),
      ]),
    ),
    LineItems: Type.Optional(
      Type.Intersect([
        LineItemListSchema,
        Type.Any({ description: 'The breakdown of information on a particular line of a table. ' }),
      ]),
    ),
  },
  {
    ref: 'LineItemGroup',
    description:
      "A grouping of tables which contain LineItems, with each table identified by the table's <code>LineItemGroupIndex</code>.",
  },
)

export type LineItemGroup = Static<typeof LineItemGroupSchema>

export const LineItemGroupListSchema = Type.Array(LineItemGroupSchema, { ref: 'LineItemGroupList' })

export type LineItemGroupList = Static<typeof LineItemGroupListSchema>

export const ExpenseDocumentSchema = Type.Object(
  {
    ExpenseIndex: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'Denotes which invoice or receipt in the document the information is coming from. First document will be 1, the second 2, and so on.',
        }),
      ]),
    ),
    SummaryFields: Type.Optional(
      Type.Intersect([
        ExpenseFieldListSchema,
        Type.Any({ description: 'Any information found outside of a table by Amazon Textract.' }),
      ]),
    ),
    LineItemGroups: Type.Optional(
      Type.Intersect([
        LineItemGroupListSchema,
        Type.Any({
          description:
            'Information detected on each table of a document, seperated into <code>LineItems</code>.',
        }),
      ]),
    ),
    Blocks: Type.Optional(
      Type.Intersect([
        BlockListSchema,
        Type.Any({
          description:
            'This is a block object, the same as reported when DetectDocumentText is run on a document. It provides word level recognition of text.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExpenseDocument',
    description: 'The structure holding all the information returned by AnalyzeExpense',
  },
)

export type ExpenseDocument = Static<typeof ExpenseDocumentSchema>

export const ExpenseDocumentListSchema = Type.Array(ExpenseDocumentSchema, {
  ref: 'ExpenseDocumentList',
})

export type ExpenseDocumentList = Static<typeof ExpenseDocumentListSchema>

export const AnalyzeExpenseResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(DocumentMetadataSchema),
    ExpenseDocuments: Type.Optional(
      Type.Intersect([
        ExpenseDocumentListSchema,
        Type.Any({ description: 'The expenses detected by Amazon Textract.' }),
      ]),
    ),
  },
  { ref: 'AnalyzeExpenseResponse' },
)

export type AnalyzeExpenseResponse = Static<typeof AnalyzeExpenseResponseSchema>

export const AnalyzeExpenseRequestSchema = Type.Object(
  { Document: DocumentSchema },
  { ref: 'AnalyzeExpenseRequest' },
)

export type AnalyzeExpenseRequest = Static<typeof AnalyzeExpenseRequestSchema>

export const ValueTypeSchema = Type.Literal('DATE', { ref: 'ValueType' })

export type ValueType = Static<typeof ValueTypeSchema>

export const NormalizedValueSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The value of the date, written as Year-Month-DayTHour:Minute:Second.',
        }),
      ]),
    ),
    ValueType: Type.Optional(
      Type.Intersect([
        ValueTypeSchema,
        Type.Any({ description: 'The normalized type of the value detected. In this case, DATE.' }),
      ]),
    ),
  },
  {
    ref: 'NormalizedValue',
    description:
      'Contains information relating to dates in a document, including the type of value, and the value.',
  },
)

export type NormalizedValue = Static<typeof NormalizedValueSchema>

export const AnalyzeIDDetectionsSchema = Type.Object(
  {
    Text: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Text of either the normalized field or value associated with it.' }),
    ]),
    NormalizedValue: Type.Optional(
      Type.Intersect([
        NormalizedValueSchema,
        Type.Any({
          description:
            'Only returned for dates, returns the type of value detected and the date written in a more machine readable way.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'The confidence score of the detected text.' }),
      ]),
    ),
  },
  {
    ref: 'AnalyzeIDDetections',
    description: 'Used to contain the information detected by an AnalyzeID operation.',
  },
)

export type AnalyzeIDDetections = Static<typeof AnalyzeIDDetectionsSchema>

export const IdentityDocumentFieldSchema = Type.Object(
  {
    Type: Type.Optional(AnalyzeIDDetectionsSchema),
    ValueDetection: Type.Optional(AnalyzeIDDetectionsSchema),
  },
  {
    ref: 'IdentityDocumentField',
    description:
      'Structure containing both the normalized type of the extracted information and the text associated with it. These are extracted as Type and Value respectively.',
  },
)

export type IdentityDocumentField = Static<typeof IdentityDocumentFieldSchema>

export const IdentityDocumentFieldListSchema = Type.Array(IdentityDocumentFieldSchema, {
  ref: 'IdentityDocumentFieldList',
})

export type IdentityDocumentFieldList = Static<typeof IdentityDocumentFieldListSchema>

export const IdentityDocumentSchema = Type.Object(
  {
    DocumentIndex: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'Denotes the placement of a document in the IdentityDocument list. The first document is marked 1, the second 2 and so on.',
        }),
      ]),
    ),
    IdentityDocumentFields: Type.Optional(
      Type.Intersect([
        IdentityDocumentFieldListSchema,
        Type.Any({
          description:
            'The structure used to record information extracted from identity documents. Contains both normalized field and value of the extracted text.',
        }),
      ]),
    ),
    Blocks: Type.Optional(
      Type.Intersect([
        BlockListSchema,
        Type.Any({
          description: 'Individual word recognition, as returned by document detection.',
        }),
      ]),
    ),
  },
  {
    ref: 'IdentityDocument',
    description: 'The structure that lists each document processed in an AnalyzeID operation.',
  },
)

export type IdentityDocument = Static<typeof IdentityDocumentSchema>

export const IdentityDocumentListSchema = Type.Array(IdentityDocumentSchema, {
  ref: 'IdentityDocumentList',
})

export type IdentityDocumentList = Static<typeof IdentityDocumentListSchema>

export const AnalyzeIDResponseSchema = Type.Object(
  {
    IdentityDocuments: Type.Optional(
      Type.Intersect([
        IdentityDocumentListSchema,
        Type.Any({
          description:
            'The list of documents processed by AnalyzeID. Includes a number denoting their place in the list and the response structure for the document.',
        }),
      ]),
    ),
    DocumentMetadata: Type.Optional(DocumentMetadataSchema),
    AnalyzeIDModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The version of the AnalyzeIdentity API being used to process documents.',
        }),
      ]),
    ),
  },
  { ref: 'AnalyzeIDResponse' },
)

export type AnalyzeIDResponse = Static<typeof AnalyzeIDResponseSchema>

export const DocumentPagesSchema = Type.Array(DocumentSchema, {
  ref: 'DocumentPages',
  minItems: 1,
  maxItems: 2,
})

export type DocumentPages = Static<typeof DocumentPagesSchema>

export const AnalyzeIDRequestSchema = Type.Object(
  {
    DocumentPages: Type.Intersect([
      DocumentPagesSchema,
      Type.Any({ description: 'The document being passed to AnalyzeID.' }),
    ]),
  },
  { ref: 'AnalyzeIDRequest' },
)

export type AnalyzeIDRequest = Static<typeof AnalyzeIDRequestSchema>

export const DetectDocumentTextResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({
          description:
            'Metadata about the document. It contains the number of pages that are detected in the document.',
        }),
      ]),
    ),
    Blocks: Type.Optional(
      Type.Intersect([
        BlockListSchema,
        Type.Any({
          description:
            "An array of <code>Block</code> objects that contain the text that's detected in the document.",
        }),
      ]),
    ),
    DetectDocumentTextModelVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'DetectDocumentTextResponse' },
)

export type DetectDocumentTextResponse = Static<typeof DetectDocumentTextResponseSchema>

export const DetectDocumentTextRequestSchema = Type.Object(
  {
    Document: Type.Intersect([
      DocumentSchema,
      Type.Any({
        description:
          "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG or PNG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
      }),
    ]),
  },
  { ref: 'DetectDocumentTextRequest' },
)

export type DetectDocumentTextRequest = Static<typeof DetectDocumentTextRequestSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('PARTIAL_SUCCESS'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 255,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const PagesSchema = Type.Array(UIntegerSchema, { ref: 'Pages' })

export type Pages = Static<typeof PagesSchema>

export const WarningSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The error code for the warning.' }),
      ]),
    ),
    Pages: Type.Optional(
      Type.Intersect([
        PagesSchema,
        Type.Any({ description: 'A list of the pages that the warning applies to.' }),
      ]),
    ),
  },
  {
    ref: 'Warning',
    description:
      'A warning about an issue that occurred during asynchronous text analysis (<a>StartDocumentAnalysis</a>) or asynchronous document text detection (<a>StartDocumentTextDetection</a>). ',
  },
)

export type Warning = Static<typeof WarningSchema>

export const WarningsSchema = Type.Array(WarningSchema, { ref: 'Warnings' })

export type Warnings = Static<typeof WarningsSchema>

export const StatusMessageSchema = Type.String({ ref: 'StatusMessage' })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const GetDocumentAnalysisResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({
          description:
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The current status of the text detection job.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text detection results.',
        }),
      ]),
    ),
    Blocks: Type.Optional(
      Type.Intersect([
        BlockListSchema,
        Type.Any({ description: 'The results of the text-analysis operation.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description: 'A list of warnings that occurred during the document-analysis operation.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'Returns if the detection job could not be completed. Contains explanation for what error occured.',
        }),
      ]),
    ),
    AnalyzeDocumentModelVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'GetDocumentAnalysisResponse' },
)

export type GetDocumentAnalysisResponse = Static<typeof GetDocumentAnalysisResponseSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type JobId = Static<typeof JobIdSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetDocumentAnalysisRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'A unique identifier for the text-detection job. The <code>JobId</code> is returned from <code>StartDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value that you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
        }),
      ]),
    ),
  },
  { ref: 'GetDocumentAnalysisRequest' },
)

export type GetDocumentAnalysisRequest = Static<typeof GetDocumentAnalysisRequestSchema>

export const InvalidJobIdExceptionSchema = Type.Any({ ref: 'InvalidJobIdException' })

export type InvalidJobIdException = Static<typeof InvalidJobIdExceptionSchema>

export const InvalidKMSKeyExceptionSchema = Type.Any({ ref: 'InvalidKMSKeyException' })

export type InvalidKMSKeyException = Static<typeof InvalidKMSKeyExceptionSchema>

export const GetDocumentTextDetectionResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({
          description:
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The current status of the text detection job.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
        }),
      ]),
    ),
    Blocks: Type.Optional(
      Type.Intersect([
        BlockListSchema,
        Type.Any({ description: 'The results of the text-detection operation.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description:
            'A list of warnings that occurred during the text-detection operation for the document.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
        }),
      ]),
    ),
    DetectDocumentTextModelVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'GetDocumentTextDetectionResponse' },
)

export type GetDocumentTextDetectionResponse = Static<typeof GetDocumentTextDetectionResponseSchema>

export const GetDocumentTextDetectionRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
        }),
      ]),
    ),
  },
  { ref: 'GetDocumentTextDetectionRequest' },
)

export type GetDocumentTextDetectionRequest = Static<typeof GetDocumentTextDetectionRequestSchema>

export const GetExpenseAnalysisResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(
      Type.Intersect([
        DocumentMetadataSchema,
        Type.Any({
          description:
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract operation.',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The current status of the text detection job.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
        }),
      ]),
    ),
    ExpenseDocuments: Type.Optional(
      Type.Intersect([
        ExpenseDocumentListSchema,
        Type.Any({ description: 'The expenses detected by Amazon Textract.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description:
            'A list of warnings that occurred during the text-detection operation for the document.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
        }),
      ]),
    ),
    AnalyzeExpenseModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current model version of AnalyzeExpense.' }),
      ]),
    ),
  },
  { ref: 'GetExpenseAnalysisResponse' },
)

export type GetExpenseAnalysisResponse = Static<typeof GetExpenseAnalysisResponseSchema>

export const GetExpenseAnalysisRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 20. If you specify a value greater than 20, a maximum of 20 results is returned. The default value is 20.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
        }),
      ]),
    ),
  },
  { ref: 'GetExpenseAnalysisRequest' },
)

export type GetExpenseAnalysisRequest = Static<typeof GetExpenseAnalysisRequestSchema>

export const PredictionSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The predicted value of a detected object.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: "Amazon Textract's confidence in its predicted value." }),
      ]),
    ),
  },
  {
    ref: 'Prediction',
    description:
      'Contains information regarding predicted values returned by Amazon Textract operations, including the predicted value and the confidence in the predicted value.',
  },
)

export type Prediction = Static<typeof PredictionSchema>

export const PredictionListSchema = Type.Array(PredictionSchema, { ref: 'PredictionList' })

export type PredictionList = Static<typeof PredictionListSchema>

export const PageClassificationSchema = Type.Object(
  {
    PageType: Type.Intersect([
      PredictionListSchema,
      Type.Any({
        description:
          'The class, or document type, assigned to a detected Page object. The class, or document type, assigned to a detected Page object.',
      }),
    ]),
    PageNumber: Type.Intersect([
      PredictionListSchema,
      Type.Any({
        description:
          " The page number the value was detected on, relative to Amazon Textract's starting position.",
      }),
    ]),
  },
  {
    ref: 'PageClassification',
    description:
      "The class assigned to a Page object detected in an input document. Contains information regarding the predicted type/class of a document's page and the page number that the Page object was detected on.",
  },
)

export type PageClassification = Static<typeof PageClassificationSchema>

export const LendingDetectionSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The text extracted for a detected value in a lending document.' }),
      ]),
    ),
    SelectionStatus: Type.Optional(
      Type.Intersect([
        SelectionStatusSchema,
        Type.Any({
          description:
            'The selection status of a selection element, such as an option button or check box.',
        }),
      ]),
    ),
    Geometry: Type.Optional(GeometrySchema),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence level for the text of a detected value in a lending document.',
        }),
      ]),
    ),
  },
  { ref: 'LendingDetection', description: 'The results extracted for a lending document.' },
)

export type LendingDetection = Static<typeof LendingDetectionSchema>

export const LendingDetectionListSchema = Type.Array(LendingDetectionSchema, {
  ref: 'LendingDetectionList',
})

export type LendingDetectionList = Static<typeof LendingDetectionListSchema>

export const LendingFieldSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type of the lending document.' }),
      ]),
    ),
    KeyDetection: Type.Optional(LendingDetectionSchema),
    ValueDetections: Type.Optional(
      Type.Intersect([
        LendingDetectionListSchema,
        Type.Any({ description: 'An array of LendingDetection objects.' }),
      ]),
    ),
  },
  {
    ref: 'LendingField',
    description:
      'Holds the normalized key-value pairs returned by AnalyzeDocument, including the document type, detected text, and geometry.',
  },
)

export type LendingField = Static<typeof LendingFieldSchema>

export const LendingFieldListSchema = Type.Array(LendingFieldSchema, { ref: 'LendingFieldList' })

export type LendingFieldList = Static<typeof LendingFieldListSchema>

export const SignatureDetectionSchema = Type.Object(
  {
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence, from 0 to 100, in the predicted values for a detected signature.',
        }),
      ]),
    ),
    Geometry: Type.Optional(GeometrySchema),
  },
  {
    ref: 'SignatureDetection',
    description: 'Information regarding a detected signature on a page.',
  },
)

export type SignatureDetection = Static<typeof SignatureDetectionSchema>

export const SignatureDetectionListSchema = Type.Array(SignatureDetectionSchema, {
  ref: 'SignatureDetectionList',
})

export type SignatureDetectionList = Static<typeof SignatureDetectionListSchema>

export const LendingDocumentSchema = Type.Object(
  {
    LendingFields: Type.Optional(
      Type.Intersect([
        LendingFieldListSchema,
        Type.Any({ description: 'An array of LendingField objects.' }),
      ]),
    ),
    SignatureDetections: Type.Optional(
      Type.Intersect([
        SignatureDetectionListSchema,
        Type.Any({ description: 'A list of signatures detected in a lending document.' }),
      ]),
    ),
  },
  {
    ref: 'LendingDocument',
    description: 'Holds the structured data returned by AnalyzeDocument for lending documents.',
  },
)

export type LendingDocument = Static<typeof LendingDocumentSchema>

export const ExtractionSchema = Type.Object(
  {
    LendingDocument: Type.Optional(
      Type.Intersect([
        LendingDocumentSchema,
        Type.Any({
          description:
            'Holds the structured data returned by AnalyzeDocument for lending documents.',
        }),
      ]),
    ),
    ExpenseDocument: Type.Optional(ExpenseDocumentSchema),
    IdentityDocument: Type.Optional(IdentityDocumentSchema),
  },
  {
    ref: 'Extraction',
    description:
      'Contains information extracted by an analysis operation after using StartLendingAnalysis.',
  },
)

export type Extraction = Static<typeof ExtractionSchema>

export const ExtractionListSchema = Type.Array(ExtractionSchema, { ref: 'ExtractionList' })

export type ExtractionList = Static<typeof ExtractionListSchema>

export const LendingResultSchema = Type.Object(
  {
    Page: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The page number for a page, with regard to whole submission.' }),
      ]),
    ),
    PageClassification: Type.Optional(
      Type.Intersect([
        PageClassificationSchema,
        Type.Any({ description: 'The classifier result for a given page.' }),
      ]),
    ),
    Extractions: Type.Optional(
      Type.Intersect([
        ExtractionListSchema,
        Type.Any({
          description:
            'An array of Extraction to hold structured data. e.g. normalized key value pairs instead of raw OCR detections .',
        }),
      ]),
    ),
  },
  {
    ref: 'LendingResult',
    description: 'Contains the detections for each page analyzed through the Analyze Lending API.',
  },
)

export type LendingResult = Static<typeof LendingResultSchema>

export const LendingResultListSchema = Type.Array(LendingResultSchema, { ref: 'LendingResultList' })

export type LendingResultList = Static<typeof LendingResultListSchema>

export const GetLendingAnalysisResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(DocumentMetadataSchema),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: ' The current status of the lending analysis job.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of lending results.',
        }),
      ]),
    ),
    Results: Type.Optional(
      Type.Intersect([
        LendingResultListSchema,
        Type.Any({
          description:
            " Holds the information returned by one of AmazonTextract's document analysis operations for the pinstripe.",
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description: ' A list of warnings that occurred during the lending analysis operation. ',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            ' Returns if the lending analysis job could not be completed. Contains explanation for what error occurred. ',
        }),
      ]),
    ),
    AnalyzeLendingModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The current model version of the Analyze Lending API.' }),
      ]),
    ),
  },
  { ref: 'GetLendingAnalysisResponse' },
)

export type GetLendingAnalysisResponse = Static<typeof GetLendingAnalysisResponseSchema>

export const GetLendingAnalysisRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value that you can specify is 30. If you specify a value greater than 30, a maximum of 30 results is returned. The default value is 30.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete, Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of lending results.',
        }),
      ]),
    ),
  },
  { ref: 'GetLendingAnalysisRequest' },
)

export type GetLendingAnalysisRequest = Static<typeof GetLendingAnalysisRequestSchema>

export const PageListSchema = Type.Array(UIntegerSchema, { ref: 'PageList' })

export type PageList = Static<typeof PageListSchema>

export const SplitDocumentSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description: 'The index for a given document in a DocumentGroup of a specific Type.',
        }),
      ]),
    ),
    Pages: Type.Optional(
      Type.Intersect([
        PageListSchema,
        Type.Any({
          description:
            'An array of page numbers for a for a given document, ordered by logical boundary.',
        }),
      ]),
    ),
  },
  {
    ref: 'SplitDocument',
    description: 'Contains information about the pages of a document, defined by logical boundary.',
  },
)

export type SplitDocument = Static<typeof SplitDocumentSchema>

export const SplitDocumentListSchema = Type.Array(SplitDocumentSchema, { ref: 'SplitDocumentList' })

export type SplitDocumentList = Static<typeof SplitDocumentListSchema>

export const DetectedSignatureSchema = Type.Object(
  {
    Page: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The page a detected signature was found on.' }),
      ]),
    ),
  },
  {
    ref: 'DetectedSignature',
    description: 'A structure that holds information regarding a detected signature on a page.',
  },
)

export type DetectedSignature = Static<typeof DetectedSignatureSchema>

export const DetectedSignatureListSchema = Type.Array(DetectedSignatureSchema, {
  ref: 'DetectedSignatureList',
})

export type DetectedSignatureList = Static<typeof DetectedSignatureListSchema>

export const UndetectedSignatureSchema = Type.Object(
  {
    Page: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The page where a signature was expected but not found.' }),
      ]),
    ),
  },
  {
    ref: 'UndetectedSignature',
    description:
      'A structure containing information about an undetected signature on a page where it was expected but not found.',
  },
)

export type UndetectedSignature = Static<typeof UndetectedSignatureSchema>

export const UndetectedSignatureListSchema = Type.Array(UndetectedSignatureSchema, {
  ref: 'UndetectedSignatureList',
})

export type UndetectedSignatureList = Static<typeof UndetectedSignatureListSchema>

export const DocumentGroupSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The type of document that Amazon Textract has detected. See <a href="https://docs.aws.amazon.com/textract/latest/dg/lending-response-objects.html">Analyze Lending Response Objects</a> for a list of all types returned by Textract.',
        }),
      ]),
    ),
    SplitDocuments: Type.Optional(
      Type.Intersect([
        SplitDocumentListSchema,
        Type.Any({
          description:
            'An array that contains information about the pages of a document, defined by logical boundary.',
        }),
      ]),
    ),
    DetectedSignatures: Type.Optional(
      Type.Intersect([
        DetectedSignatureListSchema,
        Type.Any({ description: 'A list of the detected signatures found in a document group.' }),
      ]),
    ),
    UndetectedSignatures: Type.Optional(
      Type.Intersect([
        UndetectedSignatureListSchema,
        Type.Any({
          description: 'A list of any expected signatures not found in a document group.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentGroup',
    description: 'Summary information about documents grouped by the same document type.',
  },
)

export type DocumentGroup = Static<typeof DocumentGroupSchema>

export const DocumentGroupListSchema = Type.Array(DocumentGroupSchema, { ref: 'DocumentGroupList' })

export type DocumentGroupList = Static<typeof DocumentGroupListSchema>

export const UndetectedDocumentTypeListSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'UndetectedDocumentTypeList',
})

export type UndetectedDocumentTypeList = Static<typeof UndetectedDocumentTypeListSchema>

export const LendingSummarySchema = Type.Object(
  {
    DocumentGroups: Type.Optional(
      Type.Intersect([
        DocumentGroupListSchema,
        Type.Any({ description: 'Contains an array of all DocumentGroup objects.' }),
      ]),
    ),
    UndetectedDocumentTypes: Type.Optional(
      Type.Intersect([
        UndetectedDocumentTypeListSchema,
        Type.Any({ description: 'UndetectedDocumentTypes.' }),
      ]),
    ),
  },
  {
    ref: 'LendingSummary',
    description: 'Contains information regarding DocumentGroups and UndetectedDocumentTypes.',
  },
)

export type LendingSummary = Static<typeof LendingSummarySchema>

export const GetLendingAnalysisSummaryResponseSchema = Type.Object(
  {
    DocumentMetadata: Type.Optional(DocumentMetadataSchema),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: ' The current status of the lending analysis job. ' }),
      ]),
    ),
    Summary: Type.Optional(
      Type.Intersect([
        LendingSummarySchema,
        Type.Any({ description: ' Contains summary information for documents grouped by type.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description: 'A list of warnings that occurred during the lending analysis operation.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'Returns if the lending analysis could not be completed. Contains explanation for what error occurred.',
        }),
      ]),
    ),
    AnalyzeLendingModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current model version of the Analyze Lending API.' }),
      ]),
    ),
  },
  { ref: 'GetLendingAnalysisSummaryResponse' },
)

export type GetLendingAnalysisSummaryResponse = Static<
  typeof GetLendingAnalysisSummaryResponseSchema
>

export const GetLendingAnalysisSummaryRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          ' A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from StartLendingAnalysis. A <code>JobId</code> value is only valid for 7 days.',
      }),
    ]),
  },
  { ref: 'GetLendingAnalysisSummaryRequest' },
)

export type GetLendingAnalysisSummaryRequest = Static<typeof GetLendingAnalysisSummaryRequestSchema>

export const StartDocumentAnalysisResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier for the document text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
      ]),
    ),
  },
  { ref: 'StartDocumentAnalysisResponse' },
)

export type StartDocumentAnalysisResponse = Static<typeof StartDocumentAnalysisResponseSchema>

export const DocumentLocationSchema = Type.Object(
  {
    S3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'The Amazon S3 bucket that contains the input document.' }),
      ]),
    ),
  },
  {
    ref: 'DocumentLocation',
    description:
      "<p>The Amazon S3 bucket that contains the document to be processed. It's used by asynchronous operations.</p> <p>The input document can be an image file in JPEG or PNG format. It can also be a file in PDF format.</p>",
  },
)

export type DocumentLocation = Static<typeof DocumentLocationSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const JobTagSchema = Type.String({
  ref: 'JobTag',
  pattern: '[a-zA-Z0-9_.\\-:]+',
  minLength: 1,
  maxLength: 64,
})

export type JobTag = Static<typeof JobTagSchema>

export const SNSTopicArnSchema = Type.String({
  ref: 'SNSTopicArn',
  pattern: '(^arn:([a-z\\d-]+):sns:[a-zA-Z\\d-]{1,20}:\\w{12}:.+$)',
  minLength: 20,
  maxLength: 1024,
})

export type SNSTopicArn = Static<typeof SNSTopicArnSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:([a-z\\d-]+):iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 20,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const NotificationChannelSchema = Type.Object(
  {
    SNSTopicArn: Type.Intersect([
      SNSTopicArnSchema,
      Type.Any({
        description: 'The Amazon SNS topic that Amazon Textract posts the completion status to.',
      }),
    ]),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that gives Amazon Textract publishing permissions to the Amazon SNS topic. ',
      }),
    ]),
  },
  {
    ref: 'NotificationChannel',
    description:
      'The Amazon Simple Notification Service (Amazon SNS) topic to which Amazon Textract publishes the completion status of an asynchronous document operation. ',
  },
)

export type NotificationChannel = Static<typeof NotificationChannelSchema>

export const OutputConfigSchema = Type.Object(
  {
    S3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The name of the bucket your output will go to.' }),
    ]),
    S3Prefix: Type.Optional(
      Type.Intersect([
        S3ObjectNameSchema,
        Type.Any({
          description:
            'The prefix of the object key that the output will be saved to. When not enabled, the prefix will be “textract_output".',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputConfig',
    description:
      '<p>Sets whether or not your output will go to a user created bucket. Used to set the name of the bucket, and the prefix on the output file.</p> <p> <code>OutputConfig</code> is an optional parameter which lets you adjust where your output will be placed. By default, Amazon Textract will store the results internally and can only be accessed by the Get API operations. With <code>OutputConfig</code> enabled, you can set the name of the bucket the output will be sent to the file prefix of the results where you can download your results. Additionally, you can set the <code>KMSKeyID</code> parameter to a customer master key (CMK) to encrypt your output. Without this parameter set Amazon Textract will encrypt server-side using the AWS managed CMK for Amazon S3.</p> <p>Decryption of Customer Content is necessary for processing of the documents by Amazon Textract. If your account is opted out under an AI services opt out policy then all unencrypted Customer Content is immediately and permanently deleted after the Customer Content has been processed by the service. No copy of of the output is retained by Amazon Textract. For information about how to opt out, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html"> Managing AI services opt-out policy. </a> </p> <p>For more information on data privacy, see the <a href="https://aws.amazon.com/compliance/data-privacy-faq/">Data Privacy FAQ</a>.</p>',
  },
)

export type OutputConfig = Static<typeof OutputConfigSchema>

export const KMSKeyIdSchema = Type.String({
  ref: 'KMSKeyId',
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export type KMSKeyId = Static<typeof KMSKeyIdSchema>

export const StartDocumentAnalysisRequestSchema = Type.Object(
  {
    DocumentLocation: Type.Intersect([
      DocumentLocationSchema,
      Type.Any({ description: 'The location of the document to be processed.' }),
    ]),
    FeatureTypes: Type.Intersect([
      FeatureTypesSchema,
      Type.Any({
        description:
          "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. To perform both types of analysis, add TABLES and FORMS to <code>FeatureTypes</code>. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartDocumentAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
        }),
      ]),
    ),
    OutputConfig: Type.Optional(
      Type.Intersect([
        OutputConfigSchema,
        Type.Any({
          description:
            'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the GetDocumentAnalysis operation.',
        }),
      ]),
    ),
    KMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
        }),
      ]),
    ),
    QueriesConfig: Type.Optional(QueriesConfigSchema),
  },
  { ref: 'StartDocumentAnalysisRequest' },
)

export type StartDocumentAnalysisRequest = Static<typeof StartDocumentAnalysisRequestSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const StartDocumentTextDetectionResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier of the text detection job for the document. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
      ]),
    ),
  },
  { ref: 'StartDocumentTextDetectionResponse' },
)

export type StartDocumentTextDetectionResponse = Static<
  typeof StartDocumentTextDetectionResponseSchema
>

export const StartDocumentTextDetectionRequestSchema = Type.Object(
  {
    DocumentLocation: Type.Intersect([
      DocumentLocationSchema,
      Type.Any({ description: 'The location of the document to be processed.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
        }),
      ]),
    ),
    OutputConfig: Type.Optional(
      Type.Intersect([
        OutputConfigSchema,
        Type.Any({
          description:
            'Sets if the output will go to a customer defined bucket. By default Amazon Textract will save the results internally to be accessed with the GetDocumentTextDetection operation.',
        }),
      ]),
    ),
    KMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
        }),
      ]),
    ),
  },
  { ref: 'StartDocumentTextDetectionRequest' },
)

export type StartDocumentTextDetectionRequest = Static<
  typeof StartDocumentTextDetectionRequestSchema
>

export const StartExpenseAnalysisResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
      ]),
    ),
  },
  { ref: 'StartExpenseAnalysisResponse' },
)

export type StartExpenseAnalysisResponse = Static<typeof StartExpenseAnalysisResponseSchema>

export const StartExpenseAnalysisRequestSchema = Type.Object(
  {
    DocumentLocation: Type.Intersect([
      DocumentLocationSchema,
      Type.Any({ description: 'The location of the document to be processed.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a> ',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
        }),
      ]),
    ),
    OutputConfig: Type.Optional(
      Type.Intersect([
        OutputConfigSchema,
        Type.Any({
          description:
            'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the <code>GetExpenseAnalysis</code> operation.',
        }),
      ]),
    ),
    KMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
        }),
      ]),
    ),
  },
  { ref: 'StartExpenseAnalysisRequest' },
)

export type StartExpenseAnalysisRequest = Static<typeof StartExpenseAnalysisRequestSchema>

export const StartLendingAnalysisResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
      ]),
    ),
  },
  { ref: 'StartLendingAnalysisResponse' },
)

export type StartLendingAnalysisResponse = Static<typeof StartLendingAnalysisResponseSchema>

export const StartLendingAnalysisRequestSchema = Type.Object(
  {
    DocumentLocation: DocumentLocationSchema,
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartLendingAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-sync.html">Calling Amazon Textract Asynchronous Operations</a>.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'An identifier that you specify to be included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(NotificationChannelSchema),
    OutputConfig: Type.Optional(OutputConfigSchema),
    KMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side, using SSE-S3. ',
        }),
      ]),
    ),
  },
  { ref: 'StartLendingAnalysisRequest' },
)

export type StartLendingAnalysisRequest = Static<typeof StartLendingAnalysisRequestSchema>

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
