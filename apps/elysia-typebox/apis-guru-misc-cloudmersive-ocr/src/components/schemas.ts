import { t } from 'elysia'

export const BusinessCardRecognitionResultSchema = t.Object(
  {
    AddressString: t.Optional(
      t.String({
        description: 'The address printed on the business card (if included on the business card)',
      }),
    ),
    BusinessName: t.Optional(
      t.String({
        description:
          'The name of the business printed on the business card (if included on the business card)',
      }),
    ),
    EmailAddress: t.Optional(
      t.String({
        description:
          'The email address printed on the business card (if included on the business card)',
      }),
    ),
    PersonName: t.Optional(
      t.String({
        description:
          'The name of the person printed on the business card (if included on the business card)',
      }),
    ),
    PersonTitle: t.Optional(
      t.String({
        description:
          'The title of the person printed on the business card (if included on the business card)',
      }),
    ),
    PhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number printed on the business card (if included on the business card)',
      }),
    ),
    Successful: t.Optional(
      t.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
    Timestamp: t.Optional(
      t.Date({
        description:
          'The date and time printed on the business card (if included on the business card)',
      }),
    ),
  },
  {
    description:
      'Result of recognizing a business card, to extract the key information from the business card',
  },
)

export const PointSchema = t.Object(
  {
    X: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X location in 2D in the image, where 0 represents the left edge of the image',
      }),
    ),
    Y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y location in 2D in the image, where 0 represents the top edge of the image',
      }),
    ),
  },
  {
    description:
      'Point location in 2D in an image, where 0, 0 represents the top/left corner of the image',
  },
)

export const OcrPhotoTextElementSchema = t.Object(
  {
    BoundingPoints: t.Optional(
      t.Array(PointSchema, {
        description: 'Points that form the bounding polygon around the text',
      }),
    ),
    ConfidenceLevel: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
      }),
    ),
    Height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the word in pixels',
      }),
    ),
    Text: t.Optional(t.String({ description: 'Text of the word' })),
    Width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the word in pixels',
      }),
    ),
    XLeft: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X location of the left edge of the word in pixels',
      }),
    ),
    YTop: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y location of the top edge of the word in pixels',
      }),
    ),
  },
  { description: 'A single text in an OCR document' },
)

export const FormFieldDefinitionSchema = t.Object(
  {
    AllowNumericDigits: t.Optional(
      t.Boolean({
        description:
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
      }),
    ),
    AlternateAnchor: t.Optional(
      t.String({ description: 'Optional - alterate match text for the specified anchor' }),
    ),
    AnchorMode: t.Optional(
      t.String({
        description:
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
      }),
    ),
    BottomAnchor: t.Optional(
      t.String({ description: 'Optional - the bottom anchor of the field' }),
    ),
    DataType: t.Optional(
      t.String({
        description:
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
      }),
    ),
    FieldID: t.Optional(
      t.String({
        description:
          'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
      }),
    ),
    HorizontalAlignmentType: t.Optional(
      t.String({
        description:
          'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
      }),
    ),
    Ignore: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional - Ignore any result items that contain a partial or complete match with these text strings',
      }),
    ),
    LeftAnchor: t.Optional(
      t.String({ description: 'Optional - the left-hand anchor of the field' }),
    ),
    MinimumCharacterCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      }),
    ),
    Options: t.Optional(
      t.String({
        description:
          'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
      }),
    ),
    TargetDigitCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      }),
    ),
    TargetFieldHeight_Relative: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional - scale factor for target field height - relative to height of field title',
      }),
    ),
    TargetFieldHorizontalAdjustment: t.Optional(
      t.Number({
        format: 'double',
        description: 'Optional - horizontal adjestment in relative width of the field',
      }),
    ),
    TargetFieldVerticalAdjustment: t.Optional(
      t.Number({
        format: 'double',
        description: 'Optional - vertical adjestment in relative height of the field',
      }),
    ),
    TargetFieldWidth_Relative: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
      }),
    ),
    TopAnchor: t.Optional(t.String({ description: 'Optional - the top anchor of the field' })),
    VerticalAlignmentType: t.Optional(
      t.String({
        description:
          'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
      }),
    ),
  },
  { description: 'Definition of a form field for OCR data extraction from images' },
)

export const FieldResultSchema = t.Object(
  {
    FieldValues: t.Optional(
      t.Array(OcrPhotoTextElementSchema, { description: 'Result field value(s) extracted' }),
    ),
    TargetField: t.Optional(FormFieldDefinitionSchema),
  },
  { description: 'A pairing target field and actual value read from form' },
)

export const FormTableColumnDefinitionSchema = t.Object(
  {
    AllowNumericDigits: t.Optional(
      t.Boolean({
        description:
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
      }),
    ),
    AnchorMode: t.Optional(
      t.String({
        description:
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
      }),
    ),
    ColumnID: t.Optional(
      t.String({
        description:
          'The identifier of the field; use this to identify which field is being referenced',
      }),
    ),
    DataType: t.Optional(
      t.String({
        description:
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
      }),
    ),
    MinimumCharacterCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      }),
    ),
    TopAnchor: t.Optional(
      t.String({ description: 'Optional - the top anchor of the column heading' }),
    ),
  },
  { description: 'Definition of a column within a table for OCR data extraction from images' },
)

export const FormTableDefinitionSchema = t.Object(
  {
    ColumnDefinitions: t.Optional(
      t.Array(FormTableColumnDefinitionSchema, {
        description: 'Definition of the columns in the table',
      }),
    ),
    TableID: t.Optional(t.String({ description: 'Optional; the ID of the table' })),
    TargetRowHeight_Relative: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional - scale factor for target row height - relative to height of column header',
      }),
    ),
    TargetTableHeight_Relative: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional - scale factor for target table height - relative to maximum height of headers of columns',
      }),
    ),
  },
  { description: 'Definition of a form table for OCR data extraction from images' },
)

export const FormDefinitionTemplateSchema = t.Object(
  {
    FieldDefinitions: t.Optional(
      t.Array(FormFieldDefinitionSchema, {
        description: 'Field definitions in the template; a field is comprised of a key/value pair',
      }),
    ),
    TableDefinitions: t.Optional(
      t.Array(FormTableDefinitionSchema, {
        description:
          'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
      }),
    ),
  },
  {
    description:
      'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
  },
)

export const TableCellResultSchema = t.Object(
  {
    CellValues: t.Optional(
      t.Array(OcrPhotoTextElementSchema, { description: 'Result cell value(s) extracted' }),
    ),
    ColumnID: t.Optional(t.String({ description: 'The ID of the column' })),
  },
  { description: 'The recognition result of one cell in one row in a table of a form' },
)

export const TableRowResultSchema = t.Object(
  {
    TableRowCellsResult: t.Optional(
      t.Array(TableCellResultSchema, { description: 'Table cells in this row result' }),
    ),
  },
  { description: 'One row of data in the resulting table' },
)

export const TableResultSchema = t.Object(
  {
    TableDefinition: t.Optional(FormTableDefinitionSchema),
    TableRowsResult: t.Optional(
      t.Array(TableRowResultSchema, { description: 'Rows of data in the table' }),
    ),
  },
  { description: 'The result of reading a table via OCR from a form' },
)

export const FormRecognitionResultSchema = t.Object(
  {
    BestMatchFormSettingName: t.Optional(
      t.String({
        description:
          'Optional; populated when using photo/recognize/form/advanced with the Setting Name of the best-matching highest-relevance form',
      }),
    ),
    Diagnostics: t.Optional(
      t.Array(t.String(), {
        description:
          'Diagnostic images - default is null, enable diagnostics=true to populate this parameter with one image per field',
      }),
    ),
    FieldValueExtractionResult: t.Optional(
      t.Array(FieldResultSchema, { description: 'Result of form field OCR data extraction' }),
    ),
    Successful: t.Optional(
      t.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
    TableValueExtractionResults: t.Optional(
      t.Array(TableResultSchema, { description: 'Result of form table OCR data extraction' }),
    ),
  },
  { description: 'The result of extracting form field values' },
)

export const GetPageAngleResultSchema = t.Object(
  {
    Angle: t.Optional(
      t.Number({
        format: 'double',
        description: 'Angle of the page in radians; 0 represents perfectly horizontal',
      }),
    ),
    Successful: t.Optional(
      t.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
  },
  { description: 'Result of performing a get-page-angle operation' },
)

export const OcrWordElementSchema = t.Object(
  {
    BlockNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the containing block',
      }),
    ),
    ConfidenceLevel: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
      }),
    ),
    Height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the word in pixels',
      }),
    ),
    LineNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Line number of the word',
      }),
    ),
    PageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the containing page',
      }),
    ),
    ParagraphNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the containing paragraph',
      }),
    ),
    Width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the word in pixels',
      }),
    ),
    WordNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the word in the line',
      }),
    ),
    WordText: t.Optional(t.String({ description: 'Text of the word' })),
    XLeft: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X location of the left edge of the word in pixels',
      }),
    ),
    YTop: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y location of the top edge of the word in pixels',
      }),
    ),
  },
  { description: 'A single word in an OCR document' },
)

export const OcrLineElementSchema = t.Object(
  {
    LineText: t.Optional(t.String({ description: 'Text of the line' })),
    Words: t.Optional(t.Array(OcrWordElementSchema, { description: 'Word objects in the line' })),
  },
  { description: 'A contiguous line of text in an OCR document' },
)

export const ImageToLinesWithLocationResultSchema = t.Object(
  {
    Lines: t.Optional(t.Array(OcrLineElementSchema, { description: 'Words in the image' })),
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
  },
  { description: 'Result of an image to lines-with-location OCR operation' },
)

export const ImageToTextResponseSchema = t.Object(
  {
    MeanConfidenceLevel: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
      }),
    ),
    TextResult: t.Optional(
      t.String({ description: 'Converted text string from the image input.' }),
    ),
  },
  {
    description:
      'Response from an OCR to text operation.  Includes the confience rating and converted text result.',
  },
)

export const ImageToWordsWithLocationResultSchema = t.Object(
  {
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
    Words: t.Optional(t.Array(OcrWordElementSchema, { description: 'Word elements in the image' })),
  },
  { description: 'Result of an image to words-with-location OCR operation' },
)

export const OcrPageResultSchema = t.Object({
  MeanConfidenceLevel: t.Optional(
    t.Number({
      format: 'float',
      description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
    }),
  ),
  PageNumber: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
    }),
  ),
  TextResult: t.Optional(t.String({ description: 'Converted text string from the image input.' })),
})

export const OcrPageResultWithLinesWithLocationSchema = t.Object(
  {
    Lines: t.Optional(t.Array(OcrLineElementSchema, { description: 'Word elements in the image' })),
    PageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      }),
    ),
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
  },
  { description: 'OCR results of a page, including lines of text and their location' },
)

export const OcrPageResultWithWordsWithLocationSchema = t.Object(
  {
    PageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      }),
    ),
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
    Words: t.Optional(t.Array(OcrWordElementSchema, { description: 'Word elements in the image' })),
  },
  { description: 'OCR results of a page, including words of text and their location' },
)

export const PdfToLinesWithLocationResultSchema = t.Object(
  {
    OcrPages: t.Optional(
      t.Array(OcrPageResultWithLinesWithLocationSchema, {
        description: 'OCR results for each page',
      }),
    ),
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    description:
      'Response from an OCR to lines with location operation.  Includes the confience rating and converted text result, along with the locations of the lines in the pages.',
  },
)

export const PdfToTextResponseSchema = t.Object(
  {
    OcrPages: t.Optional(t.Array(OcrPageResultSchema, { description: 'Page OCR results' })),
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    description:
      'Response from an OCR to text operation.  Includes the confidence rating and converted text result.',
  },
)

export const PdfToWordsWithLocationResultSchema = t.Object(
  {
    OcrPages: t.Optional(
      t.Array(OcrPageResultWithWordsWithLocationSchema, { description: 'OCR page results' }),
    ),
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
  },
  {
    description:
      'Response from an OCR to words with location operation.  Includes the confience rating and converted text result, along with the locations of the words in the pages.',
  },
)

export const PhotoToWordsWithLocationResultSchema = t.Object(
  {
    DiagnosticImage: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Typically null.  To analyze OCR performance, enable diagnostic mode by adding the HTTP header "DiagnosticMode" with the value "true".  When this is true, a diagnostic image showing the details of the OCR result will be set in PNG format into DiagnosticImage.',
      }),
    ),
    Successful: t.Optional(t.Boolean({ description: 'True if successful, false otherwise' })),
    TextElements: t.Optional(
      t.Array(OcrPhotoTextElementSchema, { description: 'Word elements in the image' }),
    ),
  },
  { description: 'Result of an photo to words-with-location OCR operation' },
)

export const ReceiptLineItemSchema = t.Object(
  {
    ItemDescription: t.Optional(t.String({ description: 'Description of the item' })),
    ItemPrice: t.Optional(
      t.Number({ format: 'double', description: 'Price of the item if available' }),
    ),
  },
  { description: 'Receipt line item, comprised of a product or item and a price (if available)' },
)

export const ReceiptRecognitionResultSchema = t.Object(
  {
    AddressString: t.Optional(
      t.String({
        description:
          'The address of the business printed on the receipt (if included on the receipt)',
      }),
    ),
    BusinessName: t.Optional(
      t.String({
        description: 'The name of the business printed on the receipt (if included on the receipt)',
      }),
    ),
    BusinessWebsite: t.Optional(
      t.String({
        description:
          'The website URL of the business printed on the receipt (if included on the receipt)',
      }),
    ),
    PhoneNumber: t.Optional(
      t.String({
        description: 'The phone number printed on the receipt (if included on the receipt)',
      }),
    ),
    ReceiptItems: t.Optional(
      t.Array(ReceiptLineItemSchema, {
        description:
          'The individual line items comprising the order; does not include total (see ReceiptTotal)',
      }),
    ),
    ReceiptSubTotal: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional; if available, the monetary value of the receipt subtotal - typically not including specialized line items such as Tax. If this value is not available, it will be 0.',
      }),
    ),
    ReceiptTotal: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total monetary value of the receipt (if included on the receipt)',
      }),
    ),
    Successful: t.Optional(
      t.Boolean({ description: 'True if the operation was successful, false otherwise' }),
    ),
    Timestamp: t.Optional(
      t.Date({
        description: 'The date and time printed on the receipt (if included on the receipt)',
      }),
    ),
  },
  {
    description: 'Result of recognizing a receipt, to extract the key information from the receipt',
  },
)
