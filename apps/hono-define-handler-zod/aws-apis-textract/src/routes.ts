import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UIntegerSchema = z.int().min(0)

export type UInteger = z.infer<typeof UIntegerSchema>

export const DocumentMetadataSchema = z
  .object({
    Pages: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'The number of pages that are detected in the document.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the input document.' })

export type DocumentMetadata = z.infer<typeof DocumentMetadataSchema>

export const BlockTypeSchema = z.enum([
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
])

export type BlockType = z.infer<typeof BlockTypeSchema>

export const PercentSchema = z.float32().min(0).max(100)

export type Percent = z.infer<typeof PercentSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const TextTypeSchema = z.enum(['HANDWRITING', 'PRINTED'])

export type TextType = z.infer<typeof TextTypeSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const BoundingBoxSchema = z
  .object({
    Width: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The width of the bounding box as a ratio of the overall document page width.',
          }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The height of the bounding box as a ratio of the overall document page height.',
          }),
      )
      .exactOptional(),
    Left: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The left coordinate of the bounding box as a ratio of overall document page width.',
          }),
      )
      .exactOptional(),
    Top: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The top coordinate of the bounding box as a ratio of overall document page height.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The bounding box around the detected page, text, key-value pair, table, table cell, or selection element on a document page. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall document page size. For example, if the input image is 700 x 200 pixels, and the top-left coordinate of the bounding box is 350 x 50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall document page dimension. For example, if the document page size is 700 x 200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p>',
  })

export type BoundingBox = z.infer<typeof BoundingBoxSchema>

export const PointSchema = z
  .object({
    X: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'The value of the X coordinate for a point on a <code>Polygon</code>.',
          }),
      )
      .exactOptional(),
    Y: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'The value of the Y coordinate for a point on a <code>Polygon</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The X and Y coordinates of a point on a document page. The X and Y values that are returned are ratios of the overall document page size. For example, if the input document is 700 x 200 and the operation returns X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the document page.</p> <p>An array of <code>Point</code> objects, <code>Polygon</code>, is returned by <a>DetectDocumentText</a>. <code>Polygon</code> represents a fine-grained polygon around detected text. For more information, see Geometry in the Amazon Textract Developer Guide. </p>',
  })

export type Point = z.infer<typeof PointSchema>

export const PolygonSchema = z.array(PointSchema)

export type Polygon = z.infer<typeof PolygonSchema>

export const GeometrySchema = z
  .object({
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z
          .any()
          .meta({
            description:
              'An axis-aligned coarse representation of the location of the recognized item on the document page.',
          }),
      )
      .exactOptional(),
    Polygon: z
      .intersection(
        PolygonSchema,
        z
          .any()
          .meta({
            description:
              'Within the bounding box, a fine-grained polygon around the recognized item.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about where the following items are located on a document page: detected page, text, key-value pairs, tables, table cells, and selection elements.',
  })

export type Geometry = z.infer<typeof GeometrySchema>

export const NonEmptyStringSchema = z.string().regex(/.*\S.*/)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const RelationshipTypeSchema = z.enum([
  'VALUE',
  'CHILD',
  'COMPLEX_FEATURES',
  'MERGED_CELL',
  'TITLE',
  'ANSWER',
  'TABLE',
  'TABLE_TITLE',
  'TABLE_FOOTER',
])

export type RelationshipType = z.infer<typeof RelationshipTypeSchema>

export const IdListSchema = z.array(NonEmptyStringSchema)

export type IdList = z.infer<typeof IdListSchema>

export const RelationshipSchema = z
  .object({
    Type: z
      .intersection(
        RelationshipTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of relationship between the blocks in the IDs array and the current block. The following list describes the relationship types that can be returned. </p> <ul> <li> <p> <i>VALUE</i> - A list that contains the ID of the VALUE block that's associated with the KEY of a key-value pair.</p> </li> <li> <p> <i>CHILD</i> - A list of IDs that identify blocks found within the current block object. For example, WORD blocks have a CHILD relationship to the LINE block type.</p> </li> <li> <p> <i>MERGED_CELL</i> - A list of IDs that identify each of the MERGED_CELL block types in a table.</p> </li> <li> <p> <i>ANSWER</i> - A list that contains the ID of the QUERY_RESULT block that’s associated with the corresponding QUERY block. </p> </li> <li> <p> <i>TABLE</i> - A list of IDs that identify associated TABLE block types. </p> </li> <li> <p> <i>TABLE_TITLE</i> - A list that contains the ID for the TABLE_TITLE block type in a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - A list of IDs that identify the TABLE_FOOTER block types in a table. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Ids: z
      .intersection(
        IdListSchema,
        z
          .any()
          .meta({
            description:
              'An array of IDs for related blocks. You can get the type of the relationship from the <code>Type</code> element.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about how blocks are related to each other. A <code>Block</code> object contains 0 or more <code>Relation</code> objects in a list, <code>Relationships</code>. For more information, see <a>Block</a>.</p> <p>The <code>Type</code> element provides the type of the relationship for all blocks in the <code>IDs</code> array. </p>',
  })

export type Relationship = z.infer<typeof RelationshipSchema>

export const RelationshipListSchema = z.array(RelationshipSchema)

export type RelationshipList = z.infer<typeof RelationshipListSchema>

export const EntityTypeSchema = z.enum([
  'KEY',
  'VALUE',
  'COLUMN_HEADER',
  'TABLE_TITLE',
  'TABLE_FOOTER',
  'TABLE_SECTION_TITLE',
  'TABLE_SUMMARY',
  'STRUCTURED_TABLE',
  'SEMI_STRUCTURED_TABLE',
])

export type EntityType = z.infer<typeof EntityTypeSchema>

export const EntityTypesSchema = z.array(EntityTypeSchema)

export type EntityTypes = z.infer<typeof EntityTypesSchema>

export const SelectionStatusSchema = z.enum(['SELECTED', 'NOT_SELECTED'])

export type SelectionStatus = z.infer<typeof SelectionStatusSchema>

export const QueryInputSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\s!"\#\$%'&\(\)\*\+\,\-\.\/:;=\?@\[\\\]\^_`\{\|\}~><]+$/)
  .min(1)
  .max(200)

export type QueryInput = z.infer<typeof QueryInputSchema>

export const QueryPageSchema = z
  .string()
  .regex(/^[0-9\*\-]+$/)
  .min(1)
  .max(9)

export type QueryPage = z.infer<typeof QueryPageSchema>

export const QueryPagesSchema = z.array(QueryPageSchema).min(1)

export type QueryPages = z.infer<typeof QueryPagesSchema>

export const QuerySchema = z
  .object({
    Text: z.intersection(
      QueryInputSchema,
      z
        .any()
        .meta({
          description:
            'Question that Amazon Textract will apply to the document. An example would be "What is the customer\'s SSN?"',
        }),
    ),
    Alias: z
      .intersection(
        QueryInputSchema,
        z.any().meta({ description: 'Alias attached to the query, for ease of location.' }),
      )
      .exactOptional(),
    Pages: z
      .intersection(
        QueryPagesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Pages is a parameter that the user inputs to specify which pages to apply a query to. The following is a list of rules for using this parameter.</p> <ul> <li> <p>If a page is not specified, it is set to <code>["1"]</code> by default.</p> </li> <li> <p>The following characters are allowed in the parameter\'s string: <code>0 1 2 3 4 5 6 7 8 9 - *</code>. No whitespace is allowed.</p> </li> <li> <p>When using * to indicate all pages, it must be the only element in the list.</p> </li> <li> <p>You can use page intervals, such as <code>[“1-3”, “1-1”, “4-*”]</code>. Where <code>*</code> indicates last page of document.</p> </li> <li> <p>Specified pages must be greater than 0 and less than or equal to the number of pages in the document.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Each query contains the question you want to ask in the Text and the alias you want to associate.',
  })

export type Query = z.infer<typeof QuerySchema>

export const BlockSchema = z
  .object({
    BlockType: z
      .intersection(
        BlockTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of text item that's recognized. In operations for text detection, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of the LINE <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>WORD</i> - A word detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> </ul> <p>In text analysis operations, the following types are returned:</p> <ul> <li> <p> <i>PAGE</i> - Contains a list of child <code>Block</code> objects that are detected on a document page.</p> </li> <li> <p> <i>KEY_VALUE_SET</i> - Stores the KEY and VALUE <code>Block</code> objects for linked text that's detected on a document page. Use the <code>EntityType</code> field to determine if a KEY_VALUE_SET object is a KEY <code>Block</code> object or a VALUE <code>Block</code> object. </p> </li> <li> <p> <i>WORD</i> - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p> <i>LINE</i> - A string of tab-delimited, contiguous words that are detected on a document page.</p> </li> <li> <p> <i>TABLE</i> - A table that's detected on a document page. A table is grid-based information with two or more rows or columns, with a cell span of one row and one column each. </p> </li> <li> <p> <i>TABLE_TITLE</i> - The title of a table. A title is typically a line of text above or below a table, or embedded as the first row of a table. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - The footer associated with a table. A footer is typically a line or lines of text below a table or embedded as the last row of a table. </p> </li> <li> <p> <i>CELL</i> - A cell within a detected table. The cell is the parent of the block that contains the text in the cell.</p> </li> <li> <p> <i>MERGED_CELL</i> - A cell in a table whose content spans more than one row or column. The <code>Relationships</code> array for this cell contain data from individual cells.</p> </li> <li> <p> <i>SELECTION_ELEMENT</i> - A selection element such as an option button (radio button) or a check box that's detected on a document page. Use the value of <code>SelectionStatus</code> to determine the status of the selection element.</p> </li> <li> <p> <i>SIGNATURE</i> - The location and confidene score of a signature detected on a document page. Can be returned as part of a Key-Value pair or a detected cell.</p> </li> <li> <p> <i>QUERY</i> - A question asked during the call of AnalyzeDocument. Contains an alias and an ID that attaches it to its answer.</p> </li> <li> <p> <i>QUERY_RESULT</i> - A response to a question asked during the call of analyze document. Comes with an alias and ID for ease of locating in a response. Also contains location and confidence score.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence score that Amazon Textract has in the accuracy of the recognized text and the accuracy of the geometry points around the recognized text.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: "The word or line of text that's recognized by Amazon Textract. " }),
      )
      .exactOptional(),
    TextType: z
      .intersection(
        TextTypeSchema,
        z
          .any()
          .meta({
            description:
              'The kind of text that Amazon Textract has detected. Can check for handwritten text and printed text.',
          }),
      )
      .exactOptional(),
    RowIndex: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              "The row in which a table cell is located. The first row position is 1. <code>RowIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
          }),
      )
      .exactOptional(),
    ColumnIndex: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              "The column in which a table cell appears. The first column position is 1. <code>ColumnIndex</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
          }),
      )
      .exactOptional(),
    RowSpan: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              "The number of rows that a table cell spans. <code>RowSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.",
          }),
      )
      .exactOptional(),
    ColumnSpan: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              "The number of columns that a table cell spans. <code>ColumnSpan</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>. ",
          }),
      )
      .exactOptional(),
    Geometry: z
      .intersection(
        GeometrySchema,
        z
          .any()
          .meta({
            description:
              'The location of the recognized text on the image. It includes an axis-aligned, coarse bounding box that surrounds the text, and a finer-grain polygon for more accurate spatial information. ',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the recognized text. The identifier is only unique for a single operation. ',
          }),
      )
      .exactOptional(),
    Relationships: z
      .intersection(
        RelationshipListSchema,
        z
          .any()
          .meta({
            description:
              "A list of relationship objects that describe how blocks are related to each other. For example, a LINE block object contains a CHILD relationship type with the WORD blocks that make up the line of text. There aren't Relationship objects in the list for relationships that don't exist, such as when the current block has no child blocks.",
          }),
      )
      .exactOptional(),
    EntityTypes: z
      .intersection(
        EntityTypesSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of entity. </p> <p>The following entity types can be returned by FORMS analysis:</p> <ul> <li> <p> <i>KEY</i> - An identifier for a field on the document.</p> </li> <li> <p> <i>VALUE</i> - The field text.</p> </li> </ul> <p>The following entity types can be returned by TABLES analysis:</p> <ul> <li> <p> <i>COLUMN_HEADER</i> - Identifies a cell that is a header of a column. </p> </li> <li> <p> <i>TABLE_TITLE</i> - Identifies a cell that is a title within the table. </p> </li> <li> <p> <i>TABLE_SECTION_TITLE</i> - Identifies a cell that is a title of a section within a table. A section title is a cell that typically spans an entire row above a section. </p> </li> <li> <p> <i>TABLE_FOOTER</i> - Identifies a cell that is a footer of a table. </p> </li> <li> <p> <i>TABLE_SUMMARY</i> - Identifies a summary cell of a table. A summary cell can be a row of a table or an additional, smaller table that contains summary information for another table. </p> </li> <li> <p> <i>STRUCTURED_TABLE </i> - Identifies a table with column headers where the content of each row corresponds to the headers. </p> </li> <li> <p> <i>SEMI_STRUCTURED_TABLE</i> - Identifies a non-structured table. </p> </li> </ul> <p> <code>EntityTypes</code> isn't returned by <code>DetectDocumentText</code> and <code>GetDocumentTextDetection</code>.</p>",
          }),
      )
      .exactOptional(),
    SelectionStatus: z
      .intersection(
        SelectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The selection status of a selection element, such as an option button or check box. ',
          }),
      )
      .exactOptional(),
    Page: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The page on which a block was detected. <code>Page</code> is returned by synchronous and asynchronous operations. Page values greater than 1 are only returned for multipage documents that are in PDF or TIFF format. A scanned image (JPEG/PNG) provided to an asynchronous operation, even if it contains multiple document pages, is considered a single-page document. This means that for scanned images the value of <code>Page</code> is always 1. Synchronous operations will also return a <code>Page</code> value of 1 because every input document is considered to be a single-page document.',
          }),
      )
      .exactOptional(),
    Query: z.intersection(QuerySchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({
    description:
      '<p>A <code>Block</code> represents items that are recognized in a document within a group of pixels close to each other. The information returned in a <code>Block</code> object depends on the type of operation. In text detection for documents (for example <a>DetectDocumentText</a>), you get information about the detected words and lines of text. In text analysis (for example <a>AnalyzeDocument</a>), you can also get information about the fields, tables, and selection elements that are detected in the document.</p> <p>An array of <code>Block</code> objects is returned by both synchronous and asynchronous operations. In synchronous operations, such as <a>DetectDocumentText</a>, the array of <code>Block</code> objects is the entire set of results. In asynchronous operations, such as <a>GetDocumentAnalysis</a>, the array is returned over one or more responses.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/how-it-works.html">How Amazon Textract Works</a>.</p>',
  })

export type Block = z.infer<typeof BlockSchema>

export const BlockListSchema = z.array(BlockSchema)

export type BlockList = z.infer<typeof BlockListSchema>

export const HumanLoopArnSchema = z.string().max(256)

export type HumanLoopArn = z.infer<typeof HumanLoopArnSchema>

export const HumanLoopActivationReasonSchema = z.string()

export type HumanLoopActivationReason = z.infer<typeof HumanLoopActivationReasonSchema>

export const HumanLoopActivationReasonsSchema = z.array(HumanLoopActivationReasonSchema).min(1)

export type HumanLoopActivationReasons = z.infer<typeof HumanLoopActivationReasonsSchema>

export const HumanLoopActivationConditionsEvaluationResultsSchema = z.string().max(10240)

export type HumanLoopActivationConditionsEvaluationResults = z.infer<
  typeof HumanLoopActivationConditionsEvaluationResultsSchema
>

export const HumanLoopActivationOutputSchema = z
  .object({
    HumanLoopArn: z
      .intersection(
        HumanLoopArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the HumanLoop created.' }),
      )
      .exactOptional(),
    HumanLoopActivationReasons: z
      .intersection(
        HumanLoopActivationReasonsSchema,
        z.any().meta({ description: 'Shows if and why human review was needed.' }),
      )
      .exactOptional(),
    HumanLoopActivationConditionsEvaluationResults: z
      .intersection(
        HumanLoopActivationConditionsEvaluationResultsSchema,
        z
          .any()
          .meta({
            description:
              'Shows the result of condition evaluations, including those conditions which activated a human review.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
  })

export type HumanLoopActivationOutput = z.infer<typeof HumanLoopActivationOutputSchema>

export const AnalyzeDocumentResponseSchema = z.object({
  DocumentMetadata: z
    .intersection(
      DocumentMetadataSchema,
      z
        .any()
        .meta({
          description: 'Metadata about the analyzed document. An example is the number of pages.',
        }),
    )
    .exactOptional(),
  Blocks: z
    .intersection(
      BlockListSchema,
      z
        .any()
        .meta({
          description: 'The items that are detected and analyzed by <code>AnalyzeDocument</code>.',
        }),
    )
    .exactOptional(),
  HumanLoopActivationOutput: z
    .intersection(
      HumanLoopActivationOutputSchema,
      z.any().meta({ description: 'Shows the results of the human in the loop evaluation.' }),
    )
    .exactOptional(),
  AnalyzeDocumentModelVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The version of the model used to analyze the document.' }),
    )
    .exactOptional(),
})

export type AnalyzeDocumentResponse = z.infer<typeof AnalyzeDocumentResponseSchema>

export const ImageBlobSchema = z.string().min(1).max(10485760)

export type ImageBlob = z.infer<typeof ImageBlobSchema>

export const S3BucketSchema = z
  .string()
  .regex(/[0-9A-Za-z\.\-_]*/)
  .min(3)
  .max(255)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3ObjectNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type S3ObjectName = z.infer<typeof S3ObjectNameSchema>

export const S3ObjectVersionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type S3ObjectVersion = z.infer<typeof S3ObjectVersionSchema>

export const S3ObjectSchema = z
  .object({
    Bucket: z
      .intersection(
        S3BucketSchema,
        z
          .any()
          .meta({
            description:
              'The name of the S3 bucket. Note that the # character is not valid in the file name.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        S3ObjectNameSchema,
        z
          .any()
          .meta({
            description:
              'The file name of the input document. Synchronous operations can use image files that are in JPEG or PNG format. Asynchronous operations also support PDF and TIFF format files.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              'If the bucket has versioning enabled, you can specify the object version. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The S3 bucket name and file name that identifies the document.</p> <p>The AWS Region for the S3 bucket that contains the document must match the Region that you use for Amazon Textract operations.</p> <p>For Amazon Textract to process a file in an S3 bucket, the user must have permission to access the S3 bucket and file. </p>',
  })

export type S3Object = z.infer<typeof S3ObjectSchema>

export const DocumentSchema = z
  .object({
    Bytes: z
      .intersection(
        ImageBlobSchema,
        z
          .any()
          .meta({
            description:
              "<p>A blob of base64-encoded document bytes. The maximum size of a document that's provided in a blob of bytes is 5 MB. The document bytes must be in PNG or JPEG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. </p>",
          }),
      )
      .exactOptional(),
    S3Object: z
      .intersection(
        S3ObjectSchema,
        z
          .any()
          .meta({
            description:
              "Identifies an S3 object as the document source. The maximum size of a document that's stored in an S3 bucket is 5 MB.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The input document, either as bytes or as an S3 object.</p> <p>You pass image bytes to an Amazon Textract API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass a document loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64 encoded. Your code might not need to encode document file bytes if you're using an AWS SDK to call Amazon Textract API operations. </p> <p>You pass images stored in an S3 bucket to an Amazon Textract API operation by using the <code>S3Object</code> property. Documents stored in an S3 bucket don't need to be base64 encoded.</p> <p>The AWS Region for the S3 bucket that contains the S3 object must match the AWS Region that you use for Amazon Textract operations.</p> <p>If you use the AWS CLI to call Amazon Textract operations, passing image bytes using the Bytes property isn't supported. You must first upload the document to an Amazon S3 bucket, and then call the operation using the S3Object property.</p> <p>For Amazon Textract to process an S3 object, the user must have permission to access the S3 object. </p>",
  })

export type Document = z.infer<typeof DocumentSchema>

export const FeatureTypeSchema = z.enum(['TABLES', 'FORMS', 'QUERIES', 'SIGNATURES'])

export type FeatureType = z.infer<typeof FeatureTypeSchema>

export const FeatureTypesSchema = z.array(FeatureTypeSchema)

export type FeatureTypes = z.infer<typeof FeatureTypesSchema>

export const HumanLoopNameSchema = z
  .string()
  .regex(/^[a-z0-9](-*[a-z0-9])*/)
  .min(1)
  .max(63)

export type HumanLoopName = z.infer<typeof HumanLoopNameSchema>

export const FlowDefinitionArnSchema = z.string().max(256)

export type FlowDefinitionArn = z.infer<typeof FlowDefinitionArnSchema>

export const ContentClassifierSchema = z.enum([
  'FreeOfPersonallyIdentifiableInformation',
  'FreeOfAdultContent',
])

export type ContentClassifier = z.infer<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = z.array(ContentClassifierSchema).max(256)

export type ContentClassifiers = z.infer<typeof ContentClassifiersSchema>

export const HumanLoopDataAttributesSchema = z
  .object({
    ContentClassifiers: z
      .intersection(
        ContentClassifiersSchema,
        z
          .any()
          .meta({
            description:
              'Sets whether the input image is free of personally identifiable information or adult content.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information and adult content. ',
  })

export type HumanLoopDataAttributes = z.infer<typeof HumanLoopDataAttributesSchema>

export const HumanLoopConfigSchema = z
  .object({
    HumanLoopName: z.intersection(
      HumanLoopNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the human workflow used for this image. This should be kept unique within a region.',
        }),
    ),
    FlowDefinitionArn: z.intersection(
      FlowDefinitionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow definition.' }),
    ),
    DataAttributes: z
      .intersection(
        HumanLoopDataAttributesSchema,
        z.any().meta({ description: 'Sets attributes of the input data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sets up the human review workflow the document will be sent to if one of the conditions is met. You can also set certain attributes of the image before review. ',
  })

export type HumanLoopConfig = z.infer<typeof HumanLoopConfigSchema>

export const QueriesSchema = z.array(QuerySchema).min(1)

export type Queries = z.infer<typeof QueriesSchema>

export const QueriesConfigSchema = z
  .object({ Queries: z.intersection(QueriesSchema, z.any().meta({ description: '<p/>' })) })
  .meta({ description: '<p/>' })

export type QueriesConfig = z.infer<typeof QueriesConfigSchema>

export const AnalyzeDocumentRequestSchema = z.object({
  Document: z.intersection(
    DocumentSchema,
    z
      .any()
      .meta({
        description:
          "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG, PNG, PDF, or TIFF format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
      }),
  ),
  FeatureTypes: z.intersection(
    FeatureTypesSchema,
    z
      .any()
      .meta({
        description:
          "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. Add SIGNATURES to return the locations of detected signatures. To perform both forms and table analysis, add TABLES and FORMS to <code>FeatureTypes</code>. To detect signatures within form data and table data, add SIGNATURES to either TABLES or FORMS. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
      }),
  ),
  HumanLoopConfig: z
    .intersection(
      HumanLoopConfigSchema,
      z
        .any()
        .meta({
          description:
            'Sets the configuration for the human in the loop workflow for analyzing documents.',
        }),
    )
    .exactOptional(),
  QueriesConfig: z
    .intersection(
      QueriesConfigSchema,
      z
        .any()
        .meta({
          description:
            'Contains Queries and the alias for those Queries, as determined by the input. ',
        }),
    )
    .exactOptional(),
})

export type AnalyzeDocumentRequest = z.infer<typeof AnalyzeDocumentRequestSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const InvalidS3ObjectExceptionSchema = z.any()

export type InvalidS3ObjectException = z.infer<typeof InvalidS3ObjectExceptionSchema>

export const UnsupportedDocumentExceptionSchema = z.any()

export type UnsupportedDocumentException = z.infer<typeof UnsupportedDocumentExceptionSchema>

export const DocumentTooLargeExceptionSchema = z.any()

export type DocumentTooLargeException = z.infer<typeof DocumentTooLargeExceptionSchema>

export const BadDocumentExceptionSchema = z.any()

export type BadDocumentException = z.infer<typeof BadDocumentExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ProvisionedThroughputExceededExceptionSchema = z.any()

export type ProvisionedThroughputExceededException = z.infer<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const HumanLoopQuotaExceededExceptionSchema = z.any()

export type HumanLoopQuotaExceededException = z.infer<typeof HumanLoopQuotaExceededExceptionSchema>

export const ExpenseTypeSchema = z
  .object({
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The word or line of text detected by Amazon Textract.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'The confidence of accuracy, as a percentage.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object used to store information about the Type detected by Amazon Textract.',
  })

export type ExpenseType = z.infer<typeof ExpenseTypeSchema>

export const ExpenseDetectionSchema = z
  .object({
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The word or line of text recognized by Amazon Textract' }),
      )
      .exactOptional(),
    Geometry: GeometrySchema.exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'The confidence in detection, as a percentage' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object used to store information about the Value or Label detected by Amazon Textract.',
  })

export type ExpenseDetection = z.infer<typeof ExpenseDetectionSchema>

export const ExpenseCurrencySchema = z
  .object({
    Code: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Currency code for detected currency. the current supported codes are:</p> <ul> <li> <p>USD</p> </li> <li> <p>EUR</p> </li> <li> <p>GBP</p> </li> <li> <p>CAD</p> </li> <li> <p>INR</p> </li> <li> <p>JPY</p> </li> <li> <p>CHF</p> </li> <li> <p>AUD</p> </li> <li> <p>CNY</p> </li> <li> <p>BZR</p> </li> <li> <p>SEK</p> </li> <li> <p>HKD</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Percentage confideence in the detected currency.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns the kind of currency detected.' })

export type ExpenseCurrency = z.infer<typeof ExpenseCurrencySchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const ExpenseGroupPropertySchema = z
  .object({
    Types: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'Informs you on whether the expense group is a name or an address.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides a group Id number, which will be the same for each in the group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Shows the group that a certain key belongs to. This helps differentiate between names and addresses for different organizations, that can be hard to determine via JSON response.',
  })

export type ExpenseGroupProperty = z.infer<typeof ExpenseGroupPropertySchema>

export const ExpenseGroupPropertyListSchema = z.array(ExpenseGroupPropertySchema)

export type ExpenseGroupPropertyList = z.infer<typeof ExpenseGroupPropertyListSchema>

export const ExpenseFieldSchema = z
  .object({
    Type: z
      .intersection(
        ExpenseTypeSchema,
        z
          .any()
          .meta({
            description:
              'The implied label of a detected element. Present alongside LabelDetection for explicit elements.',
          }),
      )
      .exactOptional(),
    LabelDetection: z
      .intersection(
        ExpenseDetectionSchema,
        z.any().meta({ description: 'The explicitly stated label of a detected element.' }),
      )
      .exactOptional(),
    ValueDetection: z
      .intersection(
        ExpenseDetectionSchema,
        z
          .any()
          .meta({
            description:
              'The value of a detected element. Present in explicit and implicit elements.',
          }),
      )
      .exactOptional(),
    PageNumber: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'The page number the value was detected on.' }),
      )
      .exactOptional(),
    Currency: z
      .intersection(
        ExpenseCurrencySchema,
        z
          .any()
          .meta({
            description:
              'Shows the kind of currency, both the code and confidence associated with any monatary value detected.',
          }),
      )
      .exactOptional(),
    GroupProperties: z
      .intersection(
        ExpenseGroupPropertyListSchema,
        z
          .any()
          .meta({
            description:
              "Shows which group a response object belongs to, such as whether an address line belongs to the vendor's address or the recipent's address.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Breakdown of detected information, seperated into the catagories Type, LabelDetection, and ValueDetection',
  })

export type ExpenseField = z.infer<typeof ExpenseFieldSchema>

export const ExpenseFieldListSchema = z.array(ExpenseFieldSchema)

export type ExpenseFieldList = z.infer<typeof ExpenseFieldListSchema>

export const LineItemFieldsSchema = z
  .object({
    LineItemExpenseFields: z
      .intersection(
        ExpenseFieldListSchema,
        z
          .any()
          .meta({
            description: 'ExpenseFields used to show information from detected lines on a table.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A structure that holds information about the different lines found in a document's tables.",
  })

export type LineItemFields = z.infer<typeof LineItemFieldsSchema>

export const LineItemListSchema = z.array(LineItemFieldsSchema)

export type LineItemList = z.infer<typeof LineItemListSchema>

export const LineItemGroupSchema = z
  .object({
    LineItemGroupIndex: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number used to identify a specific table in a document. The first table encountered will have a LineItemGroupIndex of 1, the second 2, etc.',
          }),
      )
      .exactOptional(),
    LineItems: z
      .intersection(
        LineItemListSchema,
        z
          .any()
          .meta({ description: 'The breakdown of information on a particular line of a table. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A grouping of tables which contain LineItems, with each table identified by the table's <code>LineItemGroupIndex</code>.",
  })

export type LineItemGroup = z.infer<typeof LineItemGroupSchema>

export const LineItemGroupListSchema = z.array(LineItemGroupSchema)

export type LineItemGroupList = z.infer<typeof LineItemGroupListSchema>

export const ExpenseDocumentSchema = z
  .object({
    ExpenseIndex: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Denotes which invoice or receipt in the document the information is coming from. First document will be 1, the second 2, and so on.',
          }),
      )
      .exactOptional(),
    SummaryFields: z
      .intersection(
        ExpenseFieldListSchema,
        z
          .any()
          .meta({ description: 'Any information found outside of a table by Amazon Textract.' }),
      )
      .exactOptional(),
    LineItemGroups: z
      .intersection(
        LineItemGroupListSchema,
        z
          .any()
          .meta({
            description:
              'Information detected on each table of a document, seperated into <code>LineItems</code>.',
          }),
      )
      .exactOptional(),
    Blocks: z
      .intersection(
        BlockListSchema,
        z
          .any()
          .meta({
            description:
              'This is a block object, the same as reported when DetectDocumentText is run on a document. It provides word level recognition of text.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure holding all the information returned by AnalyzeExpense' })

export type ExpenseDocument = z.infer<typeof ExpenseDocumentSchema>

export const ExpenseDocumentListSchema = z.array(ExpenseDocumentSchema)

export type ExpenseDocumentList = z.infer<typeof ExpenseDocumentListSchema>

export const AnalyzeExpenseResponseSchema = z.object({
  DocumentMetadata: DocumentMetadataSchema.exactOptional(),
  ExpenseDocuments: z
    .intersection(
      ExpenseDocumentListSchema,
      z.any().meta({ description: 'The expenses detected by Amazon Textract.' }),
    )
    .exactOptional(),
})

export type AnalyzeExpenseResponse = z.infer<typeof AnalyzeExpenseResponseSchema>

export const AnalyzeExpenseRequestSchema = z.object({ Document: DocumentSchema })

export type AnalyzeExpenseRequest = z.infer<typeof AnalyzeExpenseRequestSchema>

export const ValueTypeSchema = z.literal('DATE')

export type ValueType = z.infer<typeof ValueTypeSchema>

export const NormalizedValueSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The value of the date, written as Year-Month-DayTHour:Minute:Second.',
          }),
      )
      .exactOptional(),
    ValueType: z
      .intersection(
        ValueTypeSchema,
        z
          .any()
          .meta({ description: 'The normalized type of the value detected. In this case, DATE.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information relating to dates in a document, including the type of value, and the value.',
  })

export type NormalizedValue = z.infer<typeof NormalizedValueSchema>

export const AnalyzeIDDetectionsSchema = z
  .object({
    Text: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Text of either the normalized field or value associated with it.' }),
    ),
    NormalizedValue: z
      .intersection(
        NormalizedValueSchema,
        z
          .any()
          .meta({
            description:
              'Only returned for dates, returns the type of value detected and the date written in a more machine readable way.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'The confidence score of the detected text.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used to contain the information detected by an AnalyzeID operation.' })

export type AnalyzeIDDetections = z.infer<typeof AnalyzeIDDetectionsSchema>

export const IdentityDocumentFieldSchema = z
  .object({
    Type: AnalyzeIDDetectionsSchema.exactOptional(),
    ValueDetection: AnalyzeIDDetectionsSchema.exactOptional(),
  })
  .meta({
    description:
      'Structure containing both the normalized type of the extracted information and the text associated with it. These are extracted as Type and Value respectively.',
  })

export type IdentityDocumentField = z.infer<typeof IdentityDocumentFieldSchema>

export const IdentityDocumentFieldListSchema = z.array(IdentityDocumentFieldSchema)

export type IdentityDocumentFieldList = z.infer<typeof IdentityDocumentFieldListSchema>

export const IdentityDocumentSchema = z
  .object({
    DocumentIndex: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Denotes the placement of a document in the IdentityDocument list. The first document is marked 1, the second 2 and so on.',
          }),
      )
      .exactOptional(),
    IdentityDocumentFields: z
      .intersection(
        IdentityDocumentFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The structure used to record information extracted from identity documents. Contains both normalized field and value of the extracted text.',
          }),
      )
      .exactOptional(),
    Blocks: z
      .intersection(
        BlockListSchema,
        z
          .any()
          .meta({ description: 'Individual word recognition, as returned by document detection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The structure that lists each document processed in an AnalyzeID operation.',
  })

export type IdentityDocument = z.infer<typeof IdentityDocumentSchema>

export const IdentityDocumentListSchema = z.array(IdentityDocumentSchema)

export type IdentityDocumentList = z.infer<typeof IdentityDocumentListSchema>

export const AnalyzeIDResponseSchema = z.object({
  IdentityDocuments: z
    .intersection(
      IdentityDocumentListSchema,
      z
        .any()
        .meta({
          description:
            'The list of documents processed by AnalyzeID. Includes a number denoting their place in the list and the response structure for the document.',
        }),
    )
    .exactOptional(),
  DocumentMetadata: DocumentMetadataSchema.exactOptional(),
  AnalyzeIDModelVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The version of the AnalyzeIdentity API being used to process documents.',
        }),
    )
    .exactOptional(),
})

export type AnalyzeIDResponse = z.infer<typeof AnalyzeIDResponseSchema>

export const DocumentPagesSchema = z.array(DocumentSchema).min(1).max(2)

export type DocumentPages = z.infer<typeof DocumentPagesSchema>

export const AnalyzeIDRequestSchema = z.object({
  DocumentPages: z.intersection(
    DocumentPagesSchema,
    z.any().meta({ description: 'The document being passed to AnalyzeID.' }),
  ),
})

export type AnalyzeIDRequest = z.infer<typeof AnalyzeIDRequestSchema>

export const DetectDocumentTextResponseSchema = z.object({
  DocumentMetadata: z
    .intersection(
      DocumentMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Metadata about the document. It contains the number of pages that are detected in the document.',
        }),
    )
    .exactOptional(),
  Blocks: z
    .intersection(
      BlockListSchema,
      z
        .any()
        .meta({
          description:
            "An array of <code>Block</code> objects that contain the text that's detected in the document.",
        }),
    )
    .exactOptional(),
  DetectDocumentTextModelVersion: z
    .intersection(StringSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type DetectDocumentTextResponse = z.infer<typeof DetectDocumentTextResponseSchema>

export const DetectDocumentTextRequestSchema = z.object({
  Document: z.intersection(
    DocumentSchema,
    z
      .any()
      .meta({
        description:
          "<p>The input document as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Textract operations, you can't pass image bytes. The document must be an image in JPEG or PNG format.</p> <p>If you're using an AWS SDK to call Amazon Textract, you might not need to base64-encode image bytes that are passed using the <code>Bytes</code> field. </p>",
      }),
  ),
})

export type DetectDocumentTextRequest = z.infer<typeof DetectDocumentTextRequestSchema>

export const JobStatusSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'PARTIAL_SUCCESS'])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(255)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const PagesSchema = z.array(UIntegerSchema)

export type Pages = z.infer<typeof PagesSchema>

export const WarningSchema = z
  .object({
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'The error code for the warning.' }),
      )
      .exactOptional(),
    Pages: z
      .intersection(
        PagesSchema,
        z.any().meta({ description: 'A list of the pages that the warning applies to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A warning about an issue that occurred during asynchronous text analysis (<a>StartDocumentAnalysis</a>) or asynchronous document text detection (<a>StartDocumentTextDetection</a>). ',
  })

export type Warning = z.infer<typeof WarningSchema>

export const WarningsSchema = z.array(WarningSchema)

export type Warnings = z.infer<typeof WarningsSchema>

export const StatusMessageSchema = z.string()

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const GetDocumentAnalysisResponseSchema = z.object({
  DocumentMetadata: z
    .intersection(
      DocumentMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The current status of the text detection job.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text detection results.',
        }),
    )
    .exactOptional(),
  Blocks: z
    .intersection(
      BlockListSchema,
      z.any().meta({ description: 'The results of the text-analysis operation.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      WarningsSchema,
      z
        .any()
        .meta({
          description: 'A list of warnings that occurred during the document-analysis operation.',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'Returns if the detection job could not be completed. Contains explanation for what error occured.',
        }),
    )
    .exactOptional(),
  AnalyzeDocumentModelVersion: z
    .intersection(StringSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type GetDocumentAnalysisResponse = z.infer<typeof GetDocumentAnalysisResponseSchema>

export const JobIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)

export type JobId = z.infer<typeof JobIdSchema>

export const MaxResultsSchema = z.int().min(1)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetDocumentAnalysisRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the text-detection job. The <code>JobId</code> is returned from <code>StartDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value that you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
        }),
    )
    .exactOptional(),
})

export type GetDocumentAnalysisRequest = z.infer<typeof GetDocumentAnalysisRequestSchema>

export const InvalidJobIdExceptionSchema = z.any()

export type InvalidJobIdException = z.infer<typeof InvalidJobIdExceptionSchema>

export const InvalidKMSKeyExceptionSchema = z.any()

export type InvalidKMSKeyException = z.infer<typeof InvalidKMSKeyExceptionSchema>

export const GetDocumentTextDetectionResponseSchema = z.object({
  DocumentMetadata: z
    .intersection(
      DocumentMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract video operation.',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The current status of the text detection job.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
        }),
    )
    .exactOptional(),
  Blocks: z
    .intersection(
      BlockListSchema,
      z.any().meta({ description: 'The results of the text-detection operation.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      WarningsSchema,
      z
        .any()
        .meta({
          description:
            'A list of warnings that occurred during the text-detection operation for the document.',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
        }),
    )
    .exactOptional(),
  DetectDocumentTextModelVersion: z
    .intersection(StringSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type GetDocumentTextDetectionResponse = z.infer<
  typeof GetDocumentTextDetectionResponseSchema
>

export const GetDocumentTextDetectionRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 1,000. If you specify a value greater than 1,000, a maximum of 1,000 results is returned. The default value is 1,000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
        }),
    )
    .exactOptional(),
})

export type GetDocumentTextDetectionRequest = z.infer<typeof GetDocumentTextDetectionRequestSchema>

export const GetExpenseAnalysisResponseSchema = z.object({
  DocumentMetadata: z
    .intersection(
      DocumentMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a document that Amazon Textract processed. <code>DocumentMetadata</code> is returned in every page of paginated responses from an Amazon Textract operation.',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The current status of the text detection job.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of text-detection results.',
        }),
    )
    .exactOptional(),
  ExpenseDocuments: z
    .intersection(
      ExpenseDocumentListSchema,
      z.any().meta({ description: 'The expenses detected by Amazon Textract.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      WarningsSchema,
      z
        .any()
        .meta({
          description:
            'A list of warnings that occurred during the text-detection operation for the document.',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'Returns if the detection job could not be completed. Contains explanation for what error occured. ',
        }),
    )
    .exactOptional(),
  AnalyzeExpenseModelVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The current model version of AnalyzeExpense.' }),
    )
    .exactOptional(),
})

export type GetExpenseAnalysisResponse = z.infer<typeof GetExpenseAnalysisResponseSchema>

export const GetExpenseAnalysisRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 20. If you specify a value greater than 20, a maximum of 20 results is returned. The default value is 20.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more blocks to retrieve), Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of blocks.',
        }),
    )
    .exactOptional(),
})

export type GetExpenseAnalysisRequest = z.infer<typeof GetExpenseAnalysisRequestSchema>

export const PredictionSchema = z
  .object({
    Value: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The predicted value of a detected object.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: "Amazon Textract's confidence in its predicted value." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information regarding predicted values returned by Amazon Textract operations, including the predicted value and the confidence in the predicted value.',
  })

export type Prediction = z.infer<typeof PredictionSchema>

export const PredictionListSchema = z.array(PredictionSchema)

export type PredictionList = z.infer<typeof PredictionListSchema>

export const PageClassificationSchema = z
  .object({
    PageType: z.intersection(
      PredictionListSchema,
      z
        .any()
        .meta({
          description:
            'The class, or document type, assigned to a detected Page object. The class, or document type, assigned to a detected Page object.',
        }),
    ),
    PageNumber: z.intersection(
      PredictionListSchema,
      z
        .any()
        .meta({
          description:
            " The page number the value was detected on, relative to Amazon Textract's starting position.",
        }),
    ),
  })
  .meta({
    description:
      "The class assigned to a Page object detected in an input document. Contains information regarding the predicted type/class of a document's page and the page number that the Page object was detected on.",
  })

export type PageClassification = z.infer<typeof PageClassificationSchema>

export const LendingDetectionSchema = z
  .object({
    Text: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The text extracted for a detected value in a lending document.' }),
      )
      .exactOptional(),
    SelectionStatus: z
      .intersection(
        SelectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The selection status of a selection element, such as an option button or check box.',
          }),
      )
      .exactOptional(),
    Geometry: GeometrySchema.exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence level for the text of a detected value in a lending document.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The results extracted for a lending document.' })

export type LendingDetection = z.infer<typeof LendingDetectionSchema>

export const LendingDetectionListSchema = z.array(LendingDetectionSchema)

export type LendingDetectionList = z.infer<typeof LendingDetectionListSchema>

export const LendingFieldSchema = z
  .object({
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type of the lending document.' }),
      )
      .exactOptional(),
    KeyDetection: LendingDetectionSchema.exactOptional(),
    ValueDetections: z
      .intersection(
        LendingDetectionListSchema,
        z.any().meta({ description: 'An array of LendingDetection objects.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Holds the normalized key-value pairs returned by AnalyzeDocument, including the document type, detected text, and geometry.',
  })

export type LendingField = z.infer<typeof LendingFieldSchema>

export const LendingFieldListSchema = z.array(LendingFieldSchema)

export type LendingFieldList = z.infer<typeof LendingFieldListSchema>

export const SignatureDetectionSchema = z
  .object({
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence, from 0 to 100, in the predicted values for a detected signature.',
          }),
      )
      .exactOptional(),
    Geometry: GeometrySchema.exactOptional(),
  })
  .meta({ description: 'Information regarding a detected signature on a page.' })

export type SignatureDetection = z.infer<typeof SignatureDetectionSchema>

export const SignatureDetectionListSchema = z.array(SignatureDetectionSchema)

export type SignatureDetectionList = z.infer<typeof SignatureDetectionListSchema>

export const LendingDocumentSchema = z
  .object({
    LendingFields: z
      .intersection(
        LendingFieldListSchema,
        z.any().meta({ description: 'An array of LendingField objects.' }),
      )
      .exactOptional(),
    SignatureDetections: z
      .intersection(
        SignatureDetectionListSchema,
        z.any().meta({ description: 'A list of signatures detected in a lending document.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Holds the structured data returned by AnalyzeDocument for lending documents.',
  })

export type LendingDocument = z.infer<typeof LendingDocumentSchema>

export const ExtractionSchema = z
  .object({
    LendingDocument: z
      .intersection(
        LendingDocumentSchema,
        z
          .any()
          .meta({
            description:
              'Holds the structured data returned by AnalyzeDocument for lending documents.',
          }),
      )
      .exactOptional(),
    ExpenseDocument: ExpenseDocumentSchema.exactOptional(),
    IdentityDocument: IdentityDocumentSchema.exactOptional(),
  })
  .meta({
    description:
      'Contains information extracted by an analysis operation after using StartLendingAnalysis.',
  })

export type Extraction = z.infer<typeof ExtractionSchema>

export const ExtractionListSchema = z.array(ExtractionSchema)

export type ExtractionList = z.infer<typeof ExtractionListSchema>

export const LendingResultSchema = z
  .object({
    Page: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({ description: 'The page number for a page, with regard to whole submission.' }),
      )
      .exactOptional(),
    PageClassification: z
      .intersection(
        PageClassificationSchema,
        z.any().meta({ description: 'The classifier result for a given page.' }),
      )
      .exactOptional(),
    Extractions: z
      .intersection(
        ExtractionListSchema,
        z
          .any()
          .meta({
            description:
              'An array of Extraction to hold structured data. e.g. normalized key value pairs instead of raw OCR detections .',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the detections for each page analyzed through the Analyze Lending API.',
  })

export type LendingResult = z.infer<typeof LendingResultSchema>

export const LendingResultListSchema = z.array(LendingResultSchema)

export type LendingResultList = z.infer<typeof LendingResultListSchema>

export const GetLendingAnalysisResponseSchema = z.object({
  DocumentMetadata: DocumentMetadataSchema.exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: ' The current status of the lending analysis job.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Textract returns this token. You can use this token in the subsequent request to retrieve the next set of lending results.',
        }),
    )
    .exactOptional(),
  Results: z
    .intersection(
      LendingResultListSchema,
      z
        .any()
        .meta({
          description:
            " Holds the information returned by one of AmazonTextract's document analysis operations for the pinstripe.",
        }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      WarningsSchema,
      z
        .any()
        .meta({
          description: ' A list of warnings that occurred during the lending analysis operation. ',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            ' Returns if the lending analysis job could not be completed. Contains explanation for what error occurred. ',
        }),
    )
    .exactOptional(),
  AnalyzeLendingModelVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' The current model version of the Analyze Lending API.' }),
    )
    .exactOptional(),
})

export type GetLendingAnalysisResponse = z.infer<typeof GetLendingAnalysisResponseSchema>

export const GetLendingAnalysisRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value that you can specify is 30. If you specify a value greater than 30, a maximum of 30 results is returned. The default value is 30.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete, Amazon Textract returns a pagination token in the response. You can use this pagination token to retrieve the next set of lending results.',
        }),
    )
    .exactOptional(),
})

export type GetLendingAnalysisRequest = z.infer<typeof GetLendingAnalysisRequestSchema>

export const PageListSchema = z.array(UIntegerSchema)

export type PageList = z.infer<typeof PageListSchema>

export const SplitDocumentSchema = z
  .object({
    Index: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description: 'The index for a given document in a DocumentGroup of a specific Type.',
          }),
      )
      .exactOptional(),
    Pages: z
      .intersection(
        PageListSchema,
        z
          .any()
          .meta({
            description:
              'An array of page numbers for a for a given document, ordered by logical boundary.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the pages of a document, defined by logical boundary.',
  })

export type SplitDocument = z.infer<typeof SplitDocumentSchema>

export const SplitDocumentListSchema = z.array(SplitDocumentSchema)

export type SplitDocumentList = z.infer<typeof SplitDocumentListSchema>

export const DetectedSignatureSchema = z
  .object({
    Page: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'The page a detected signature was found on.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A structure that holds information regarding a detected signature on a page.',
  })

export type DetectedSignature = z.infer<typeof DetectedSignatureSchema>

export const DetectedSignatureListSchema = z.array(DetectedSignatureSchema)

export type DetectedSignatureList = z.infer<typeof DetectedSignatureListSchema>

export const UndetectedSignatureSchema = z
  .object({
    Page: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'The page where a signature was expected but not found.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure containing information about an undetected signature on a page where it was expected but not found.',
  })

export type UndetectedSignature = z.infer<typeof UndetectedSignatureSchema>

export const UndetectedSignatureListSchema = z.array(UndetectedSignatureSchema)

export type UndetectedSignatureList = z.infer<typeof UndetectedSignatureListSchema>

export const DocumentGroupSchema = z
  .object({
    Type: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The type of document that Amazon Textract has detected. See <a href="https://docs.aws.amazon.com/textract/latest/dg/lending-response-objects.html">Analyze Lending Response Objects</a> for a list of all types returned by Textract.',
          }),
      )
      .exactOptional(),
    SplitDocuments: z
      .intersection(
        SplitDocumentListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains information about the pages of a document, defined by logical boundary.',
          }),
      )
      .exactOptional(),
    DetectedSignatures: z
      .intersection(
        DetectedSignatureListSchema,
        z
          .any()
          .meta({ description: 'A list of the detected signatures found in a document group.' }),
      )
      .exactOptional(),
    UndetectedSignatures: z
      .intersection(
        UndetectedSignatureListSchema,
        z
          .any()
          .meta({
            description: 'A list of any expected signatures not found in a document group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about documents grouped by the same document type.' })

export type DocumentGroup = z.infer<typeof DocumentGroupSchema>

export const DocumentGroupListSchema = z.array(DocumentGroupSchema)

export type DocumentGroupList = z.infer<typeof DocumentGroupListSchema>

export const UndetectedDocumentTypeListSchema = z.array(NonEmptyStringSchema)

export type UndetectedDocumentTypeList = z.infer<typeof UndetectedDocumentTypeListSchema>

export const LendingSummarySchema = z
  .object({
    DocumentGroups: z
      .intersection(
        DocumentGroupListSchema,
        z.any().meta({ description: 'Contains an array of all DocumentGroup objects.' }),
      )
      .exactOptional(),
    UndetectedDocumentTypes: z
      .intersection(
        UndetectedDocumentTypeListSchema,
        z.any().meta({ description: 'UndetectedDocumentTypes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information regarding DocumentGroups and UndetectedDocumentTypes.',
  })

export type LendingSummary = z.infer<typeof LendingSummarySchema>

export const GetLendingAnalysisSummaryResponseSchema = z.object({
  DocumentMetadata: DocumentMetadataSchema.exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: ' The current status of the lending analysis job. ' }),
    )
    .exactOptional(),
  Summary: z
    .intersection(
      LendingSummarySchema,
      z.any().meta({ description: ' Contains summary information for documents grouped by type.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      WarningsSchema,
      z
        .any()
        .meta({
          description: 'A list of warnings that occurred during the lending analysis operation.',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'Returns if the lending analysis could not be completed. Contains explanation for what error occurred.',
        }),
    )
    .exactOptional(),
  AnalyzeLendingModelVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The current model version of the Analyze Lending API.' }),
    )
    .exactOptional(),
})

export type GetLendingAnalysisSummaryResponse = z.infer<
  typeof GetLendingAnalysisSummaryResponseSchema
>

export const GetLendingAnalysisSummaryRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          ' A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from StartLendingAnalysis. A <code>JobId</code> value is only valid for 7 days.',
      }),
  ),
})

export type GetLendingAnalysisSummaryRequest = z.infer<
  typeof GetLendingAnalysisSummaryRequestSchema
>

export const StartDocumentAnalysisResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the document text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
    )
    .exactOptional(),
})

export type StartDocumentAnalysisResponse = z.infer<typeof StartDocumentAnalysisResponseSchema>

export const DocumentLocationSchema = z
  .object({
    S3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'The Amazon S3 bucket that contains the input document.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The Amazon S3 bucket that contains the document to be processed. It's used by asynchronous operations.</p> <p>The input document can be an image file in JPEG or PNG format. It can also be a file in PDF format.</p>",
  })

export type DocumentLocation = z.infer<typeof DocumentLocationSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const JobTagSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-:]+/)
  .min(1)
  .max(64)

export type JobTag = z.infer<typeof JobTagSchema>

export const SNSTopicArnSchema = z
  .string()
  .regex(/(^arn:([a-z\d-]+):sns:[a-zA-Z\d-]{1,20}:\w{12}:.+$)/)
  .min(20)
  .max(1024)

export type SNSTopicArn = z.infer<typeof SNSTopicArnSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .min(20)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const NotificationChannelSchema = z
  .object({
    SNSTopicArn: z.intersection(
      SNSTopicArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon SNS topic that Amazon Textract posts the completion status to.',
        }),
    ),
    RoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that gives Amazon Textract publishing permissions to the Amazon SNS topic. ',
        }),
    ),
  })
  .meta({
    description:
      'The Amazon Simple Notification Service (Amazon SNS) topic to which Amazon Textract publishes the completion status of an asynchronous document operation. ',
  })

export type NotificationChannel = z.infer<typeof NotificationChannelSchema>

export const OutputConfigSchema = z
  .object({
    S3Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The name of the bucket your output will go to.' }),
    ),
    S3Prefix: z
      .intersection(
        S3ObjectNameSchema,
        z
          .any()
          .meta({
            description:
              'The prefix of the object key that the output will be saved to. When not enabled, the prefix will be “textract_output".',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Sets whether or not your output will go to a user created bucket. Used to set the name of the bucket, and the prefix on the output file.</p> <p> <code>OutputConfig</code> is an optional parameter which lets you adjust where your output will be placed. By default, Amazon Textract will store the results internally and can only be accessed by the Get API operations. With <code>OutputConfig</code> enabled, you can set the name of the bucket the output will be sent to the file prefix of the results where you can download your results. Additionally, you can set the <code>KMSKeyID</code> parameter to a customer master key (CMK) to encrypt your output. Without this parameter set Amazon Textract will encrypt server-side using the AWS managed CMK for Amazon S3.</p> <p>Decryption of Customer Content is necessary for processing of the documents by Amazon Textract. If your account is opted out under an AI services opt out policy then all unencrypted Customer Content is immediately and permanently deleted after the Customer Content has been processed by the service. No copy of of the output is retained by Amazon Textract. For information about how to opt out, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html"> Managing AI services opt-out policy. </a> </p> <p>For more information on data privacy, see the <a href="https://aws.amazon.com/compliance/data-privacy-faq/">Data Privacy FAQ</a>.</p>',
  })

export type OutputConfig = z.infer<typeof OutputConfigSchema>

export const KMSKeyIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .min(1)
  .max(2048)

export type KMSKeyId = z.infer<typeof KMSKeyIdSchema>

export const StartDocumentAnalysisRequestSchema = z.object({
  DocumentLocation: z.intersection(
    DocumentLocationSchema,
    z.any().meta({ description: 'The location of the document to be processed.' }),
  ),
  FeatureTypes: z.intersection(
    FeatureTypesSchema,
    z
      .any()
      .meta({
        description:
          "A list of the types of analysis to perform. Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. To perform both types of analysis, add TABLES and FORMS to <code>FeatureTypes</code>. All lines and words detected in the document are included in the response (including text that isn't related to the value of <code>FeatureTypes</code>). ",
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartDocumentAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
        }),
    )
    .exactOptional(),
  OutputConfig: z
    .intersection(
      OutputConfigSchema,
      z
        .any()
        .meta({
          description:
            'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the GetDocumentAnalysis operation.',
        }),
    )
    .exactOptional(),
  KMSKeyId: z
    .intersection(
      KMSKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
        }),
    )
    .exactOptional(),
  QueriesConfig: QueriesConfigSchema.exactOptional(),
})

export type StartDocumentAnalysisRequest = z.infer<typeof StartDocumentAnalysisRequestSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const StartDocumentTextDetectionResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the text detection job for the document. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetDocumentTextDetection</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
    )
    .exactOptional(),
})

export type StartDocumentTextDetectionResponse = z.infer<
  typeof StartDocumentTextDetectionResponseSchema
>

export const StartDocumentTextDetectionRequestSchema = z.object({
  DocumentLocation: z.intersection(
    DocumentLocationSchema,
    z.any().meta({ description: 'The location of the document to be processed.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a>.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier that you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
        }),
    )
    .exactOptional(),
  OutputConfig: z
    .intersection(
      OutputConfigSchema,
      z
        .any()
        .meta({
          description:
            'Sets if the output will go to a customer defined bucket. By default Amazon Textract will save the results internally to be accessed with the GetDocumentTextDetection operation.',
        }),
    )
    .exactOptional(),
  KMSKeyId: z
    .intersection(
      KMSKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
        }),
    )
    .exactOptional(),
})

export type StartDocumentTextDetectionRequest = z.infer<
  typeof StartDocumentTextDetectionRequestSchema
>

export const StartExpenseAnalysisResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the text detection job. The <code>JobId</code> is returned from <code>StartExpenseAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
    )
    .exactOptional(),
})

export type StartExpenseAnalysisResponse = z.infer<typeof StartExpenseAnalysisResponseSchema>

export const StartExpenseAnalysisRequestSchema = z.object({
  DocumentLocation: z.intersection(
    DocumentLocationSchema,
    z.any().meta({ description: 'The location of the document to be processed.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'The idempotent token that\'s used to identify the start request. If you use the same token with multiple <code>StartDocumentTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-async.html">Calling Amazon Textract Asynchronous Operations</a> ',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).",
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic ARN that you want Amazon Textract to publish the completion status of the operation to. ',
        }),
    )
    .exactOptional(),
  OutputConfig: z
    .intersection(
      OutputConfigSchema,
      z
        .any()
        .meta({
          description:
            'Sets if the output will go to a customer defined bucket. By default, Amazon Textract will save the results internally to be accessed by the <code>GetExpenseAnalysis</code> operation.',
        }),
    )
    .exactOptional(),
  KMSKeyId: z
    .intersection(
      KMSKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side,using SSE-S3.',
        }),
    )
    .exactOptional(),
})

export type StartExpenseAnalysisRequest = z.infer<typeof StartExpenseAnalysisRequestSchema>

export const StartLendingAnalysisResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the lending or text-detection job. The <code>JobId</code> is returned from <code>StartLendingAnalysis</code>. A <code>JobId</code> value is only valid for 7 days.',
        }),
    )
    .exactOptional(),
})

export type StartLendingAnalysisResponse = z.infer<typeof StartLendingAnalysisResponseSchema>

export const StartLendingAnalysisRequestSchema = z.object({
  DocumentLocation: DocumentLocationSchema,
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'The idempotent token that you use to identify the start request. If you use the same token with multiple <code>StartLendingAnalysis</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentally started more than once. For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/api-sync.html">Calling Amazon Textract Asynchronous Operations</a>.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that you specify to be included in the completion notification published to the Amazon SNS topic. For example, you can use <code>JobTag</code> to identify the type of document that the completion notification corresponds to (such as a tax form or a receipt).',
        }),
    )
    .exactOptional(),
  NotificationChannel: NotificationChannelSchema.exactOptional(),
  OutputConfig: OutputConfigSchema.exactOptional(),
  KMSKeyId: z
    .intersection(
      KMSKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The KMS key used to encrypt the inference results. This can be in either Key ID or Key Alias format. When a KMS key is provided, the KMS key will be used for server-side encryption of the objects in the customer bucket. When this parameter is not enabled, the result will be encrypted server side, using SSE-S3. ',
        }),
    )
    .exactOptional(),
})

export type StartLendingAnalysisRequest = z.infer<typeof StartLendingAnalysisRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetTextractAnalyzeDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.AnalyzeDocument'),
  }),
  json: AnalyzeDocumentRequestSchema,
  response: AnalyzeDocumentResponseSchema,
})

export const postXAmzTargetTextractAnalyzeExpenseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.AnalyzeExpense'),
  }),
  json: AnalyzeExpenseRequestSchema,
  response: AnalyzeExpenseResponseSchema,
})

export const postXAmzTargetTextractAnalyzeIDHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.AnalyzeID'),
  }),
  json: AnalyzeIDRequestSchema,
  response: AnalyzeIDResponseSchema,
})

export const postXAmzTargetTextractDetectDocumentTextHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.DetectDocumentText'),
  }),
  json: DetectDocumentTextRequestSchema,
  response: DetectDocumentTextResponseSchema,
})

export const postXAmzTargetTextractGetDocumentAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.GetDocumentAnalysis'),
  }),
  json: GetDocumentAnalysisRequestSchema,
  response: GetDocumentAnalysisResponseSchema,
})

export const postXAmzTargetTextractGetDocumentTextDetectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.GetDocumentTextDetection'),
  }),
  json: GetDocumentTextDetectionRequestSchema,
  response: GetDocumentTextDetectionResponseSchema,
})

export const postXAmzTargetTextractGetExpenseAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.GetExpenseAnalysis'),
  }),
  json: GetExpenseAnalysisRequestSchema,
  response: GetExpenseAnalysisResponseSchema,
})

export const postXAmzTargetTextractGetLendingAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.GetLendingAnalysis'),
  }),
  json: GetLendingAnalysisRequestSchema,
  response: GetLendingAnalysisResponseSchema,
})

export const postXAmzTargetTextractGetLendingAnalysisSummaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.GetLendingAnalysisSummary'),
  }),
  json: GetLendingAnalysisSummaryRequestSchema,
  response: GetLendingAnalysisSummaryResponseSchema,
})

export const postXAmzTargetTextractStartDocumentAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.StartDocumentAnalysis'),
  }),
  json: StartDocumentAnalysisRequestSchema,
  response: StartDocumentAnalysisResponseSchema,
})

export const postXAmzTargetTextractStartDocumentTextDetectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.StartDocumentTextDetection'),
  }),
  json: StartDocumentTextDetectionRequestSchema,
  response: StartDocumentTextDetectionResponseSchema,
})

export const postXAmzTargetTextractStartExpenseAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.StartExpenseAnalysis'),
  }),
  json: StartExpenseAnalysisRequestSchema,
  response: StartExpenseAnalysisResponseSchema,
})

export const postXAmzTargetTextractStartLendingAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Textract.StartLendingAnalysis'),
  }),
  json: StartLendingAnalysisRequestSchema,
  response: StartLendingAnalysisResponseSchema,
})
