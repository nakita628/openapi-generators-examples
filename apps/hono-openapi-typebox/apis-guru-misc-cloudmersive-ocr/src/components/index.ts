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

export const BusinessCardRecognitionResultSchema = Type.Object(
  {
    AddressString: Type.Optional(
      Type.String({
        description: 'The address printed on the business card (if included on the business card)',
      }),
    ),
    BusinessName: Type.Optional(
      Type.String({
        description:
          'The name of the business printed on the business card (if included on the business card)',
      }),
    ),
    EmailAddress: Type.Optional(
      Type.String({
        description:
          'The email address printed on the business card (if included on the business card)',
      }),
    ),
    PersonName: Type.Optional(
      Type.String({
        description:
          'The name of the person printed on the business card (if included on the business card)',
      }),
    ),
    PersonTitle: Type.Optional(
      Type.String({
        description:
          'The title of the person printed on the business card (if included on the business card)',
      }),
    ),
    PhoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number printed on the business card (if included on the business card)',
      }),
    ),
    Successful: Type.Optional(
      Type.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
    Timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time printed on the business card (if included on the business card)',
      }),
    ),
  },
  {
    ref: 'BusinessCardRecognitionResult',
    description:
      'Result of recognizing a business card, to extract the key information from the business card',
  },
)

export type BusinessCardRecognitionResult = Static<typeof BusinessCardRecognitionResultSchema>

export const PointSchema = Type.Object(
  {
    X: Type.Optional(
      Type.Integer({
        description: 'X location in 2D in the image, where 0 represents the left edge of the image',
      }),
    ),
    Y: Type.Optional(
      Type.Integer({
        description: 'Y location in 2D in the image, where 0 represents the top edge of the image',
      }),
    ),
  },
  {
    ref: 'Point',
    description:
      'Point location in 2D in an image, where 0, 0 represents the top/left corner of the image',
  },
)

export type Point = Static<typeof PointSchema>

export const OcrPhotoTextElementSchema = Type.Object(
  {
    BoundingPoints: Type.Optional(
      Type.Array(PointSchema, {
        description: 'Points that form the bounding polygon around the text',
      }),
    ),
    ConfidenceLevel: Type.Optional(
      Type.Number({
        description:
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
      }),
    ),
    Height: Type.Optional(Type.Integer({ description: 'Height of the word in pixels' })),
    Text: Type.Optional(Type.String({ description: 'Text of the word' })),
    Width: Type.Optional(Type.Integer({ description: 'Width of the word in pixels' })),
    XLeft: Type.Optional(
      Type.Integer({ description: 'X location of the left edge of the word in pixels' }),
    ),
    YTop: Type.Optional(
      Type.Integer({ description: 'Y location of the top edge of the word in pixels' }),
    ),
  },
  { ref: 'OcrPhotoTextElement', description: 'A single text in an OCR document' },
)

export type OcrPhotoTextElement = Static<typeof OcrPhotoTextElementSchema>

export const FormFieldDefinitionSchema = Type.Object(
  {
    AllowNumericDigits: Type.Optional(
      Type.Boolean({
        description:
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
      }),
    ),
    AlternateAnchor: Type.Optional(
      Type.String({ description: 'Optional - alterate match text for the specified anchor' }),
    ),
    AnchorMode: Type.Optional(
      Type.String({
        description:
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
      }),
    ),
    BottomAnchor: Type.Optional(
      Type.String({ description: 'Optional - the bottom anchor of the field' }),
    ),
    DataType: Type.Optional(
      Type.String({
        description:
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
      }),
    ),
    FieldID: Type.Optional(
      Type.String({
        description:
          'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
      }),
    ),
    HorizontalAlignmentType: Type.Optional(
      Type.String({
        description:
          'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
      }),
    ),
    Ignore: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional - Ignore any result items that contain a partial or complete match with these text strings',
      }),
    ),
    LeftAnchor: Type.Optional(
      Type.String({ description: 'Optional - the left-hand anchor of the field' }),
    ),
    MinimumCharacterCount: Type.Optional(
      Type.Integer({
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      }),
    ),
    Options: Type.Optional(
      Type.String({
        description:
          'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
      }),
    ),
    TargetDigitCount: Type.Optional(
      Type.Integer({
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      }),
    ),
    TargetFieldHeight_Relative: Type.Optional(
      Type.Number({
        description:
          'Optional - scale factor for target field height - relative to height of field title',
      }),
    ),
    TargetFieldHorizontalAdjustment: Type.Optional(
      Type.Number({
        description: 'Optional - horizontal adjestment in relative width of the field',
      }),
    ),
    TargetFieldVerticalAdjustment: Type.Optional(
      Type.Number({
        description: 'Optional - vertical adjestment in relative height of the field',
      }),
    ),
    TargetFieldWidth_Relative: Type.Optional(
      Type.Number({
        description:
          'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
      }),
    ),
    TopAnchor: Type.Optional(
      Type.String({ description: 'Optional - the top anchor of the field' }),
    ),
    VerticalAlignmentType: Type.Optional(
      Type.String({
        description:
          'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
      }),
    ),
  },
  {
    ref: 'FormFieldDefinition',
    description: 'Definition of a form field for OCR data extraction from images',
  },
)

export type FormFieldDefinition = Static<typeof FormFieldDefinitionSchema>

export const FieldResultSchema = Type.Object(
  {
    FieldValues: Type.Optional(
      Type.Array(OcrPhotoTextElementSchema, { description: 'Result field value(s) extracted' }),
    ),
    TargetField: Type.Optional(FormFieldDefinitionSchema),
  },
  { ref: 'FieldResult', description: 'A pairing target field and actual value read from form' },
)

export type FieldResult = Static<typeof FieldResultSchema>

export const FormTableColumnDefinitionSchema = Type.Object(
  {
    AllowNumericDigits: Type.Optional(
      Type.Boolean({
        description:
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
      }),
    ),
    AnchorMode: Type.Optional(
      Type.String({
        description:
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
      }),
    ),
    ColumnID: Type.Optional(
      Type.String({
        description:
          'The identifier of the field; use this to identify which field is being referenced',
      }),
    ),
    DataType: Type.Optional(
      Type.String({
        description:
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
      }),
    ),
    MinimumCharacterCount: Type.Optional(
      Type.Integer({
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      }),
    ),
    TopAnchor: Type.Optional(
      Type.String({ description: 'Optional - the top anchor of the column heading' }),
    ),
  },
  {
    ref: 'FormTableColumnDefinition',
    description: 'Definition of a column within a table for OCR data extraction from images',
  },
)

export type FormTableColumnDefinition = Static<typeof FormTableColumnDefinitionSchema>

export const FormTableDefinitionSchema = Type.Object(
  {
    ColumnDefinitions: Type.Optional(
      Type.Array(FormTableColumnDefinitionSchema, {
        description: 'Definition of the columns in the table',
      }),
    ),
    TableID: Type.Optional(Type.String({ description: 'Optional; the ID of the table' })),
    TargetRowHeight_Relative: Type.Optional(
      Type.Number({
        description:
          'Optional - scale factor for target row height - relative to height of column header',
      }),
    ),
    TargetTableHeight_Relative: Type.Optional(
      Type.Number({
        description:
          'Optional - scale factor for target table height - relative to maximum height of headers of columns',
      }),
    ),
  },
  {
    ref: 'FormTableDefinition',
    description: 'Definition of a form table for OCR data extraction from images',
  },
)

export type FormTableDefinition = Static<typeof FormTableDefinitionSchema>

export const FormDefinitionTemplateSchema = Type.Object(
  {
    FieldDefinitions: Type.Optional(
      Type.Array(FormFieldDefinitionSchema, {
        description: 'Field definitions in the template; a field is comprised of a key/value pair',
      }),
    ),
    TableDefinitions: Type.Optional(
      Type.Array(FormTableDefinitionSchema, {
        description:
          'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
      }),
    ),
  },
  {
    ref: 'FormDefinitionTemplate',
    description:
      'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
  },
)

export type FormDefinitionTemplate = Static<typeof FormDefinitionTemplateSchema>

export const TableCellResultSchema = Type.Object(
  {
    CellValues: Type.Optional(
      Type.Array(OcrPhotoTextElementSchema, { description: 'Result cell value(s) extracted' }),
    ),
    ColumnID: Type.Optional(Type.String({ description: 'The ID of the column' })),
  },
  {
    ref: 'TableCellResult',
    description: 'The recognition result of one cell in one row in a table of a form',
  },
)

export type TableCellResult = Static<typeof TableCellResultSchema>

export const TableRowResultSchema = Type.Object(
  {
    TableRowCellsResult: Type.Optional(
      Type.Array(TableCellResultSchema, { description: 'Table cells in this row result' }),
    ),
  },
  { ref: 'TableRowResult', description: 'One row of data in the resulting table' },
)

export type TableRowResult = Static<typeof TableRowResultSchema>

export const TableResultSchema = Type.Object(
  {
    TableDefinition: Type.Optional(FormTableDefinitionSchema),
    TableRowsResult: Type.Optional(
      Type.Array(TableRowResultSchema, { description: 'Rows of data in the table' }),
    ),
  },
  { ref: 'TableResult', description: 'The result of reading a table via OCR from a form' },
)

export type TableResult = Static<typeof TableResultSchema>

export const FormRecognitionResultSchema = Type.Object(
  {
    BestMatchFormSettingName: Type.Optional(
      Type.String({
        description:
          'Optional; populated when using photo/recognize/form/advanced with the Setting Name of the best-matching highest-relevance form',
      }),
    ),
    Diagnostics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Diagnostic images - default is null, enable diagnostics=true to populate this parameter with one image per field',
      }),
    ),
    FieldValueExtractionResult: Type.Optional(
      Type.Array(FieldResultSchema, { description: 'Result of form field OCR data extraction' }),
    ),
    Successful: Type.Optional(
      Type.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
    TableValueExtractionResults: Type.Optional(
      Type.Array(TableResultSchema, { description: 'Result of form table OCR data extraction' }),
    ),
  },
  { ref: 'FormRecognitionResult', description: 'The result of extracting form field values' },
)

export type FormRecognitionResult = Static<typeof FormRecognitionResultSchema>

export const GetPageAngleResultSchema = Type.Object(
  {
    Angle: Type.Optional(
      Type.Number({
        description: 'Angle of the page in radians; 0 represents perfectly horizontal',
      }),
    ),
    Successful: Type.Optional(
      Type.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
  },
  { ref: 'GetPageAngleResult', description: 'Result of performing a get-page-angle operation' },
)

export type GetPageAngleResult = Static<typeof GetPageAngleResultSchema>

export const OcrWordElementSchema = Type.Object(
  {
    BlockNumber: Type.Optional(Type.Integer({ description: 'Index of the containing block' })),
    ConfidenceLevel: Type.Optional(
      Type.Number({
        description:
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
      }),
    ),
    Height: Type.Optional(Type.Integer({ description: 'Height of the word in pixels' })),
    LineNumber: Type.Optional(Type.Integer({ description: 'Line number of the word' })),
    PageNumber: Type.Optional(Type.Integer({ description: 'Index of the containing page' })),
    ParagraphNumber: Type.Optional(
      Type.Integer({ description: 'Index of the containing paragraph' }),
    ),
    Width: Type.Optional(Type.Integer({ description: 'Width of the word in pixels' })),
    WordNumber: Type.Optional(Type.Integer({ description: 'Index of the word in the line' })),
    WordText: Type.Optional(Type.String({ description: 'Text of the word' })),
    XLeft: Type.Optional(
      Type.Integer({ description: 'X location of the left edge of the word in pixels' }),
    ),
    YTop: Type.Optional(
      Type.Integer({ description: 'Y location of the top edge of the word in pixels' }),
    ),
  },
  { ref: 'OcrWordElement', description: 'A single word in an OCR document' },
)

export type OcrWordElement = Static<typeof OcrWordElementSchema>

export const OcrLineElementSchema = Type.Object(
  {
    LineText: Type.Optional(Type.String({ description: 'Text of the line' })),
    Words: Type.Optional(
      Type.Array(OcrWordElementSchema, { description: 'Word objects in the line' }),
    ),
  },
  { ref: 'OcrLineElement', description: 'A contiguous line of text in an OCR document' },
)

export type OcrLineElement = Static<typeof OcrLineElementSchema>

export const ImageToLinesWithLocationResultSchema = Type.Object(
  {
    Lines: Type.Optional(Type.Array(OcrLineElementSchema, { description: 'Words in the image' })),
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    ref: 'ImageToLinesWithLocationResult',
    description: 'Result of an image to lines-with-location OCR operation',
  },
)

export type ImageToLinesWithLocationResult = Static<typeof ImageToLinesWithLocationResultSchema>

export const ImageToTextResponseSchema = Type.Object(
  {
    MeanConfidenceLevel: Type.Optional(
      Type.Number({
        description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
      }),
    ),
    TextResult: Type.Optional(
      Type.String({ description: 'Converted text string from the image input.' }),
    ),
  },
  {
    ref: 'ImageToTextResponse',
    description:
      'Response from an OCR to text operation.  Includes the confience rating and converted text result.',
  },
)

export type ImageToTextResponse = Static<typeof ImageToTextResponseSchema>

export const ImageToWordsWithLocationResultSchema = Type.Object(
  {
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
    Words: Type.Optional(
      Type.Array(OcrWordElementSchema, { description: 'Word elements in the image' }),
    ),
  },
  {
    ref: 'ImageToWordsWithLocationResult',
    description: 'Result of an image to words-with-location OCR operation',
  },
)

export type ImageToWordsWithLocationResult = Static<typeof ImageToWordsWithLocationResultSchema>

export const OcrPageResultSchema = Type.Object(
  {
    MeanConfidenceLevel: Type.Optional(
      Type.Number({
        description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
      }),
    ),
    PageNumber: Type.Optional(
      Type.Integer({
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      }),
    ),
    TextResult: Type.Optional(
      Type.String({ description: 'Converted text string from the image input.' }),
    ),
  },
  { ref: 'OcrPageResult' },
)

export type OcrPageResult = Static<typeof OcrPageResultSchema>

export const OcrPageResultWithLinesWithLocationSchema = Type.Object(
  {
    Lines: Type.Optional(
      Type.Array(OcrLineElementSchema, { description: 'Word elements in the image' }),
    ),
    PageNumber: Type.Optional(
      Type.Integer({
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      }),
    ),
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    ref: 'OcrPageResultWithLinesWithLocation',
    description: 'OCR results of a page, including lines of text and their location',
  },
)

export type OcrPageResultWithLinesWithLocation = Static<
  typeof OcrPageResultWithLinesWithLocationSchema
>

export const OcrPageResultWithWordsWithLocationSchema = Type.Object(
  {
    PageNumber: Type.Optional(
      Type.Integer({
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      }),
    ),
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
    Words: Type.Optional(
      Type.Array(OcrWordElementSchema, { description: 'Word elements in the image' }),
    ),
  },
  {
    ref: 'OcrPageResultWithWordsWithLocation',
    description: 'OCR results of a page, including words of text and their location',
  },
)

export type OcrPageResultWithWordsWithLocation = Static<
  typeof OcrPageResultWithWordsWithLocationSchema
>

export const PdfToLinesWithLocationResultSchema = Type.Object(
  {
    OcrPages: Type.Optional(
      Type.Array(OcrPageResultWithLinesWithLocationSchema, {
        description: 'OCR results for each page',
      }),
    ),
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    ref: 'PdfToLinesWithLocationResult',
    description:
      'Response from an OCR to lines with location operation.  Includes the confience rating and converted text result, along with the locations of the lines in the pages.',
  },
)

export type PdfToLinesWithLocationResult = Static<typeof PdfToLinesWithLocationResultSchema>

export const PdfToTextResponseSchema = Type.Object(
  {
    OcrPages: Type.Optional(Type.Array(OcrPageResultSchema, { description: 'Page OCR results' })),
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    ref: 'PdfToTextResponse',
    description:
      'Response from an OCR to text operation.  Includes the confidence rating and converted text result.',
  },
)

export type PdfToTextResponse = Static<typeof PdfToTextResponseSchema>

export const PdfToWordsWithLocationResultSchema = Type.Object(
  {
    OcrPages: Type.Optional(
      Type.Array(OcrPageResultWithWordsWithLocationSchema, { description: 'OCR page results' }),
    ),
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    ref: 'PdfToWordsWithLocationResult',
    description:
      'Response from an OCR to words with location operation.  Includes the confience rating and converted text result, along with the locations of the words in the pages.',
  },
)

export type PdfToWordsWithLocationResult = Static<typeof PdfToWordsWithLocationResultSchema>

export const PhotoToWordsWithLocationResultSchema = Type.Object(
  {
    DiagnosticImage: Type.Optional(
      Type.String({
        description:
          'Typically null.  To analyze OCR performance, enable diagnostic mode by adding the HTTP header "DiagnosticMode" with the value "true".  When this is true, a diagnostic image showing the details of the OCR result will be set in PNG format into DiagnosticImage.',
      }),
    ),
    Successful: Type.Optional(Type.Boolean({ description: 'True if successful, false otherwise' })),
    TextElements: Type.Optional(
      Type.Array(OcrPhotoTextElementSchema, { description: 'Word elements in the image' }),
    ),
  },
  {
    ref: 'PhotoToWordsWithLocationResult',
    description: 'Result of an photo to words-with-location OCR operation',
  },
)

export type PhotoToWordsWithLocationResult = Static<typeof PhotoToWordsWithLocationResultSchema>

export const ReceiptLineItemSchema = Type.Object(
  {
    ItemDescription: Type.Optional(Type.String({ description: 'Description of the item' })),
    ItemPrice: Type.Optional(Type.Number({ description: 'Price of the item if available' })),
  },
  {
    ref: 'ReceiptLineItem',
    description: 'Receipt line item, comprised of a product or item and a price (if available)',
  },
)

export type ReceiptLineItem = Static<typeof ReceiptLineItemSchema>

export const ReceiptRecognitionResultSchema = Type.Object(
  {
    AddressString: Type.Optional(
      Type.String({
        description:
          'The address of the business printed on the receipt (if included on the receipt)',
      }),
    ),
    BusinessName: Type.Optional(
      Type.String({
        description: 'The name of the business printed on the receipt (if included on the receipt)',
      }),
    ),
    BusinessWebsite: Type.Optional(
      Type.String({
        description:
          'The website URL of the business printed on the receipt (if included on the receipt)',
      }),
    ),
    PhoneNumber: Type.Optional(
      Type.String({
        description: 'The phone number printed on the receipt (if included on the receipt)',
      }),
    ),
    ReceiptItems: Type.Optional(
      Type.Array(ReceiptLineItemSchema, {
        description:
          'The individual line items comprising the order; does not include total (see ReceiptTotal)',
      }),
    ),
    ReceiptSubTotal: Type.Optional(
      Type.Number({
        description:
          'Optional; if available, the monetary value of the receipt subtotal - typically not including specialized line items such as Tax. If this value is not available, it will be 0.',
      }),
    ),
    ReceiptTotal: Type.Optional(
      Type.Number({
        description: 'The total monetary value of the receipt (if included on the receipt)',
      }),
    ),
    Successful: Type.Optional(
      Type.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
    Timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time printed on the receipt (if included on the receipt)',
      }),
    ),
  },
  {
    ref: 'ReceiptRecognitionResult',
    description: 'Result of recognizing a receipt, to extract the key information from the receipt',
  },
)

export type ReceiptRecognitionResult = Static<typeof ReceiptRecognitionResultSchema>

export const ApikeySecurityScheme = {
  description: 'API Key Authentication',
  in: 'header',
  name: 'Apikey',
  type: 'apiKey',
}

export const ImageOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            imageFile: Type.String({
              description:
                'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
            }),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const PdfOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ imageFile: Type.String({ description: 'PDF file to perform OCR on.' }) }),
        ),
      ),
    },
  },
  required: true,
}
