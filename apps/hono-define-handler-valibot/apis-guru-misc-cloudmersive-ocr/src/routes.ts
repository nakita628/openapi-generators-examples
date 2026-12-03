import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BusinessCardRecognitionResultSchema = v.pipe(
  v.partial(
    v.object({
      AddressString: v.pipe(
        v.string(),
        v.description(
          'The address printed on the business card (if included on the business card)',
        ),
      ),
      BusinessName: v.pipe(
        v.string(),
        v.description(
          'The name of the business printed on the business card (if included on the business card)',
        ),
      ),
      EmailAddress: v.pipe(
        v.string(),
        v.description(
          'The email address printed on the business card (if included on the business card)',
        ),
      ),
      PersonName: v.pipe(
        v.string(),
        v.description(
          'The name of the person printed on the business card (if included on the business card)',
        ),
      ),
      PersonTitle: v.pipe(
        v.string(),
        v.description(
          'The title of the person printed on the business card (if included on the business card)',
        ),
      ),
      PhoneNumber: v.pipe(
        v.string(),
        v.description(
          'The phone number printed on the business card (if included on the business card)',
        ),
      ),
      Successful: v.pipe(
        v.boolean(),
        v.description('True if the operation was successful, false otherwise'),
      ),
      Timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time printed on the business card (if included on the business card)',
        ),
      ),
    }),
  ),
  v.description(
    'Result of recognizing a business card, to extract the key information from the business card',
  ),
)

export type BusinessCardRecognitionResult = v.InferOutput<
  typeof BusinessCardRecognitionResultSchema
>

export const PointSchema = v.pipe(
  v.partial(
    v.object({
      X: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'X location in 2D in the image, where 0 represents the left edge of the image',
        ),
      ),
      Y: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Y location in 2D in the image, where 0 represents the top edge of the image',
        ),
      ),
    }),
  ),
  v.description(
    'Point location in 2D in an image, where 0, 0 represents the top/left corner of the image',
  ),
)

export type Point = v.InferOutput<typeof PointSchema>

export const OcrPhotoTextElementSchema = v.pipe(
  v.partial(
    v.object({
      BoundingPoints: v.pipe(
        v.array(PointSchema),
        v.description('Points that form the bounding polygon around the text'),
      ),
      ConfidenceLevel: v.pipe(
        v.number(),
        v.description(
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
        ),
      ),
      Height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of the word in pixels'),
      ),
      Text: v.pipe(v.string(), v.description('Text of the word')),
      Width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of the word in pixels'),
      ),
      XLeft: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('X location of the left edge of the word in pixels'),
      ),
      YTop: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Y location of the top edge of the word in pixels'),
      ),
    }),
  ),
  v.description('A single text in an OCR document'),
)

export type OcrPhotoTextElement = v.InferOutput<typeof OcrPhotoTextElementSchema>

export const FormFieldDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      AllowNumericDigits: v.pipe(
        v.boolean(),
        v.description(
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
        ),
      ),
      AlternateAnchor: v.pipe(
        v.string(),
        v.description('Optional - alterate match text for the specified anchor'),
      ),
      AnchorMode: v.pipe(
        v.string(),
        v.description(
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
        ),
      ),
      BottomAnchor: v.pipe(v.string(), v.description('Optional - the bottom anchor of the field')),
      DataType: v.pipe(
        v.string(),
        v.description(
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
        ),
      ),
      FieldID: v.pipe(
        v.string(),
        v.description(
          'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
        ),
      ),
      HorizontalAlignmentType: v.pipe(
        v.string(),
        v.description(
          'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
        ),
      ),
      Ignore: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional - Ignore any result items that contain a partial or complete match with these text strings',
        ),
      ),
      LeftAnchor: v.pipe(v.string(), v.description('Optional - the left-hand anchor of the field')),
      MinimumCharacterCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional - the target number of digits in the field; useful for fixed-length fields',
        ),
      ),
      Options: v.pipe(
        v.string(),
        v.description(
          'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
        ),
      ),
      TargetDigitCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional - the target number of digits in the field; useful for fixed-length fields',
        ),
      ),
      TargetFieldHeight_Relative: v.pipe(
        v.number(),
        v.description(
          'Optional - scale factor for target field height - relative to height of field title',
        ),
      ),
      TargetFieldHorizontalAdjustment: v.pipe(
        v.number(),
        v.description('Optional - horizontal adjestment in relative width of the field'),
      ),
      TargetFieldVerticalAdjustment: v.pipe(
        v.number(),
        v.description('Optional - vertical adjestment in relative height of the field'),
      ),
      TargetFieldWidth_Relative: v.pipe(
        v.number(),
        v.description(
          'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
        ),
      ),
      TopAnchor: v.pipe(v.string(), v.description('Optional - the top anchor of the field')),
      VerticalAlignmentType: v.pipe(
        v.string(),
        v.description(
          'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
        ),
      ),
    }),
  ),
  v.description('Definition of a form field for OCR data extraction from images'),
)

export type FormFieldDefinition = v.InferOutput<typeof FormFieldDefinitionSchema>

export const FieldResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldValues: v.pipe(
        v.array(OcrPhotoTextElementSchema),
        v.description('Result field value(s) extracted'),
      ),
      TargetField: FormFieldDefinitionSchema,
    }),
  ),
  v.description('A pairing target field and actual value read from form'),
)

export type FieldResult = v.InferOutput<typeof FieldResultSchema>

export const FormTableColumnDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      AllowNumericDigits: v.pipe(
        v.boolean(),
        v.description(
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
        ),
      ),
      AnchorMode: v.pipe(
        v.string(),
        v.description(
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
        ),
      ),
      ColumnID: v.pipe(
        v.string(),
        v.description(
          'The identifier of the field; use this to identify which field is being referenced',
        ),
      ),
      DataType: v.pipe(
        v.string(),
        v.description(
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
        ),
      ),
      MinimumCharacterCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional - the target number of digits in the field; useful for fixed-length fields',
        ),
      ),
      TopAnchor: v.pipe(
        v.string(),
        v.description('Optional - the top anchor of the column heading'),
      ),
    }),
  ),
  v.description('Definition of a column within a table for OCR data extraction from images'),
)

export type FormTableColumnDefinition = v.InferOutput<typeof FormTableColumnDefinitionSchema>

export const FormTableDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      ColumnDefinitions: v.pipe(
        v.array(FormTableColumnDefinitionSchema),
        v.description('Definition of the columns in the table'),
      ),
      TableID: v.pipe(v.string(), v.description('Optional; the ID of the table')),
      TargetRowHeight_Relative: v.pipe(
        v.number(),
        v.description(
          'Optional - scale factor for target row height - relative to height of column header',
        ),
      ),
      TargetTableHeight_Relative: v.pipe(
        v.number(),
        v.description(
          'Optional - scale factor for target table height - relative to maximum height of headers of columns',
        ),
      ),
    }),
  ),
  v.description('Definition of a form table for OCR data extraction from images'),
)

export type FormTableDefinition = v.InferOutput<typeof FormTableDefinitionSchema>

export const FormDefinitionTemplateSchema = v.pipe(
  v.partial(
    v.object({
      FieldDefinitions: v.pipe(
        v.array(FormFieldDefinitionSchema),
        v.description(
          'Field definitions in the template; a field is comprised of a key/value pair',
        ),
      ),
      TableDefinitions: v.pipe(
        v.array(FormTableDefinitionSchema),
        v.description(
          'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
        ),
      ),
    }),
  ),
  v.description(
    'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
  ),
)

export type FormDefinitionTemplate = v.InferOutput<typeof FormDefinitionTemplateSchema>

export const TableCellResultSchema = v.pipe(
  v.partial(
    v.object({
      CellValues: v.pipe(
        v.array(OcrPhotoTextElementSchema),
        v.description('Result cell value(s) extracted'),
      ),
      ColumnID: v.pipe(v.string(), v.description('The ID of the column')),
    }),
  ),
  v.description('The recognition result of one cell in one row in a table of a form'),
)

export type TableCellResult = v.InferOutput<typeof TableCellResultSchema>

export const TableRowResultSchema = v.pipe(
  v.partial(
    v.object({
      TableRowCellsResult: v.pipe(
        v.array(TableCellResultSchema),
        v.description('Table cells in this row result'),
      ),
    }),
  ),
  v.description('One row of data in the resulting table'),
)

export type TableRowResult = v.InferOutput<typeof TableRowResultSchema>

export const TableResultSchema = v.pipe(
  v.partial(
    v.object({
      TableDefinition: FormTableDefinitionSchema,
      TableRowsResult: v.pipe(
        v.array(TableRowResultSchema),
        v.description('Rows of data in the table'),
      ),
    }),
  ),
  v.description('The result of reading a table via OCR from a form'),
)

export type TableResult = v.InferOutput<typeof TableResultSchema>

export const FormRecognitionResultSchema = v.pipe(
  v.partial(
    v.object({
      BestMatchFormSettingName: v.pipe(
        v.string(),
        v.description(
          'Optional; populated when using photo/recognize/form/advanced with the Setting Name of the best-matching highest-relevance form',
        ),
      ),
      Diagnostics: v.pipe(
        v.array(v.string()),
        v.description(
          'Diagnostic images - default is null, enable diagnostics=true to populate this parameter with one image per field',
        ),
      ),
      FieldValueExtractionResult: v.pipe(
        v.array(FieldResultSchema),
        v.description('Result of form field OCR data extraction'),
      ),
      Successful: v.pipe(
        v.boolean(),
        v.description('True if the operation was successful, false otherwise'),
      ),
      TableValueExtractionResults: v.pipe(
        v.array(TableResultSchema),
        v.description('Result of form table OCR data extraction'),
      ),
    }),
  ),
  v.description('The result of extracting form field values'),
)

export type FormRecognitionResult = v.InferOutput<typeof FormRecognitionResultSchema>

export const GetPageAngleResultSchema = v.pipe(
  v.partial(
    v.object({
      Angle: v.pipe(
        v.number(),
        v.description('Angle of the page in radians; 0 represents perfectly horizontal'),
      ),
      Successful: v.pipe(
        v.boolean(),
        v.description('True if the operation was successful, false otherwise'),
      ),
    }),
  ),
  v.description('Result of performing a get-page-angle operation'),
)

export type GetPageAngleResult = v.InferOutput<typeof GetPageAngleResultSchema>

export const OcrWordElementSchema = v.pipe(
  v.partial(
    v.object({
      BlockNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the containing block'),
      ),
      ConfidenceLevel: v.pipe(
        v.number(),
        v.description(
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
        ),
      ),
      Height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of the word in pixels'),
      ),
      LineNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Line number of the word'),
      ),
      PageNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the containing page'),
      ),
      ParagraphNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the containing paragraph'),
      ),
      Width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of the word in pixels'),
      ),
      WordNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the word in the line'),
      ),
      WordText: v.pipe(v.string(), v.description('Text of the word')),
      XLeft: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('X location of the left edge of the word in pixels'),
      ),
      YTop: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Y location of the top edge of the word in pixels'),
      ),
    }),
  ),
  v.description('A single word in an OCR document'),
)

export type OcrWordElement = v.InferOutput<typeof OcrWordElementSchema>

export const OcrLineElementSchema = v.pipe(
  v.partial(
    v.object({
      LineText: v.pipe(v.string(), v.description('Text of the line')),
      Words: v.pipe(v.array(OcrWordElementSchema), v.description('Word objects in the line')),
    }),
  ),
  v.description('A contiguous line of text in an OCR document'),
)

export type OcrLineElement = v.InferOutput<typeof OcrLineElementSchema>

export const ImageToLinesWithLocationResultSchema = v.pipe(
  v.partial(
    v.object({
      Lines: v.pipe(v.array(OcrLineElementSchema), v.description('Words in the image')),
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
    }),
  ),
  v.description('Result of an image to lines-with-location OCR operation'),
)

export type ImageToLinesWithLocationResult = v.InferOutput<
  typeof ImageToLinesWithLocationResultSchema
>

export const ImageToTextResponseSchema = v.pipe(
  v.partial(
    v.object({
      MeanConfidenceLevel: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Confidence level rating of the OCR operation; ratings above 80% are strong.',
        ),
      ),
      TextResult: v.pipe(v.string(), v.description('Converted text string from the image input.')),
    }),
  ),
  v.description(
    'Response from an OCR to text operation.  Includes the confience rating and converted text result.',
  ),
)

export type ImageToTextResponse = v.InferOutput<typeof ImageToTextResponseSchema>

export const ImageToWordsWithLocationResultSchema = v.pipe(
  v.partial(
    v.object({
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
      Words: v.pipe(v.array(OcrWordElementSchema), v.description('Word elements in the image')),
    }),
  ),
  v.description('Result of an image to words-with-location OCR operation'),
)

export type ImageToWordsWithLocationResult = v.InferOutput<
  typeof ImageToWordsWithLocationResultSchema
>

export const OcrPageResultSchema = v.partial(
  v.object({
    MeanConfidenceLevel: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Confidence level rating of the OCR operation; ratings above 80% are strong.'),
    ),
    PageNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      ),
    ),
    TextResult: v.pipe(v.string(), v.description('Converted text string from the image input.')),
  }),
)

export type OcrPageResult = v.InferOutput<typeof OcrPageResultSchema>

export const OcrPageResultWithLinesWithLocationSchema = v.pipe(
  v.partial(
    v.object({
      Lines: v.pipe(v.array(OcrLineElementSchema), v.description('Word elements in the image')),
      PageNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
        ),
      ),
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
    }),
  ),
  v.description('OCR results of a page, including lines of text and their location'),
)

export type OcrPageResultWithLinesWithLocation = v.InferOutput<
  typeof OcrPageResultWithLinesWithLocationSchema
>

export const OcrPageResultWithWordsWithLocationSchema = v.pipe(
  v.partial(
    v.object({
      PageNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
        ),
      ),
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
      Words: v.pipe(v.array(OcrWordElementSchema), v.description('Word elements in the image')),
    }),
  ),
  v.description('OCR results of a page, including words of text and their location'),
)

export type OcrPageResultWithWordsWithLocation = v.InferOutput<
  typeof OcrPageResultWithWordsWithLocationSchema
>

export const PdfToLinesWithLocationResultSchema = v.pipe(
  v.partial(
    v.object({
      OcrPages: v.pipe(
        v.array(OcrPageResultWithLinesWithLocationSchema),
        v.description('OCR results for each page'),
      ),
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
    }),
  ),
  v.description(
    'Response from an OCR to lines with location operation.  Includes the confience rating and converted text result, along with the locations of the lines in the pages.',
  ),
)

export type PdfToLinesWithLocationResult = v.InferOutput<typeof PdfToLinesWithLocationResultSchema>

export const PdfToTextResponseSchema = v.pipe(
  v.partial(
    v.object({
      OcrPages: v.pipe(v.array(OcrPageResultSchema), v.description('Page OCR results')),
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
    }),
  ),
  v.description(
    'Response from an OCR to text operation.  Includes the confidence rating and converted text result.',
  ),
)

export type PdfToTextResponse = v.InferOutput<typeof PdfToTextResponseSchema>

export const PdfToWordsWithLocationResultSchema = v.pipe(
  v.partial(
    v.object({
      OcrPages: v.pipe(
        v.array(OcrPageResultWithWordsWithLocationSchema),
        v.description('OCR page results'),
      ),
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
    }),
  ),
  v.description(
    'Response from an OCR to words with location operation.  Includes the confience rating and converted text result, along with the locations of the words in the pages.',
  ),
)

export type PdfToWordsWithLocationResult = v.InferOutput<typeof PdfToWordsWithLocationResultSchema>

export const PhotoToWordsWithLocationResultSchema = v.pipe(
  v.partial(
    v.object({
      DiagnosticImage: v.pipe(
        v.string(),
        v.description(
          'Typically null.  To analyze OCR performance, enable diagnostic mode by adding the HTTP header "DiagnosticMode" with the value "true".  When this is true, a diagnostic image showing the details of the OCR result will be set in PNG format into DiagnosticImage.',
        ),
      ),
      Successful: v.pipe(v.boolean(), v.description('True if successful, false otherwise')),
      TextElements: v.pipe(
        v.array(OcrPhotoTextElementSchema),
        v.description('Word elements in the image'),
      ),
    }),
  ),
  v.description('Result of an photo to words-with-location OCR operation'),
)

export type PhotoToWordsWithLocationResult = v.InferOutput<
  typeof PhotoToWordsWithLocationResultSchema
>

export const ReceiptLineItemSchema = v.pipe(
  v.partial(
    v.object({
      ItemDescription: v.pipe(v.string(), v.description('Description of the item')),
      ItemPrice: v.pipe(v.number(), v.description('Price of the item if available')),
    }),
  ),
  v.description('Receipt line item, comprised of a product or item and a price (if available)'),
)

export type ReceiptLineItem = v.InferOutput<typeof ReceiptLineItemSchema>

export const ReceiptRecognitionResultSchema = v.pipe(
  v.partial(
    v.object({
      AddressString: v.pipe(
        v.string(),
        v.description(
          'The address of the business printed on the receipt (if included on the receipt)',
        ),
      ),
      BusinessName: v.pipe(
        v.string(),
        v.description(
          'The name of the business printed on the receipt (if included on the receipt)',
        ),
      ),
      BusinessWebsite: v.pipe(
        v.string(),
        v.description(
          'The website URL of the business printed on the receipt (if included on the receipt)',
        ),
      ),
      PhoneNumber: v.pipe(
        v.string(),
        v.description('The phone number printed on the receipt (if included on the receipt)'),
      ),
      ReceiptItems: v.pipe(
        v.array(ReceiptLineItemSchema),
        v.description(
          'The individual line items comprising the order; does not include total (see ReceiptTotal)',
        ),
      ),
      ReceiptSubTotal: v.pipe(
        v.number(),
        v.description(
          'Optional; if available, the monetary value of the receipt subtotal - typically not including specialized line items such as Tax. If this value is not available, it will be 0.',
        ),
      ),
      ReceiptTotal: v.pipe(
        v.number(),
        v.description('The total monetary value of the receipt (if included on the receipt)'),
      ),
      Successful: v.pipe(
        v.boolean(),
        v.description('True if the operation was successful, false otherwise'),
      ),
      Timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time printed on the receipt (if included on the receipt)'),
      ),
    }),
  ),
  v.description('Result of recognizing a receipt, to extract the key information from the receipt'),
)

export type ReceiptRecognitionResult = v.InferOutput<typeof ReceiptRecognitionResultSchema>

export const ApikeySecurityScheme = {
  description: 'API Key Authentication',
  in: 'header',
  name: 'Apikey',
  type: 'apiKey',
}

export const ImageOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    },
  },
  required: true,
}
export const PdfOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        imageFile: v.pipe(v.file(), v.description('PDF file to perform OCR on.')),
      }),
    },
  },
  required: true,
}

export const postOcrImageToLinesWithLocationHandler = defineHandler({
  header: v.partial(v.object({ language: v.string(), preprocessing: v.string() })),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: ImageToLinesWithLocationResultSchema,
})

export const postOcrImageToWordsWithLocationHandler = defineHandler({
  header: v.partial(v.object({ language: v.string(), preprocessing: v.string() })),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: ImageToWordsWithLocationResultSchema,
})

export const postOcrImageToTextHandler = defineHandler({
  header: v.partial(
    v.object({ recognitionmode: v.string(), language: v.string(), preprocessing: v.string() }),
  ),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: ImageToTextResponseSchema,
})

export const postOcrPdfToLinesWithLocationHandler = defineHandler({
  header: v.partial(v.object({ language: v.string(), preprocessing: v.string() })),
  form: v.object({ imageFile: v.pipe(v.file(), v.description('PDF file to perform OCR on.')) }),
  response: PdfToLinesWithLocationResultSchema,
})

export const postOcrPdfToWordsWithLocationHandler = defineHandler({
  header: v.partial(v.object({ language: v.string(), preprocessing: v.string() })),
  form: v.object({ imageFile: v.pipe(v.file(), v.description('PDF file to perform OCR on.')) }),
  response: PdfToWordsWithLocationResultSchema,
})

export const postOcrPdfToTextHandler = defineHandler({
  header: v.partial(
    v.object({ recognitionmode: v.string(), language: v.string(), preprocessing: v.string() }),
  ),
  form: v.object({ imageFile: v.pipe(v.file(), v.description('PDF file to perform OCR on.')) }),
  response: PdfToTextResponseSchema,
})

export const postOcrPhotoRecognizeBusinessCardHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: BusinessCardRecognitionResultSchema,
})

export const postOcrPhotoRecognizeFormHandler = defineHandler({
  header: v.partial(
    v.object({
      formtemplatedefinition: v.pipe(
        v.partial(
          v.object({
            FieldDefinitions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        AllowNumericDigits: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                          ),
                        ),
                        AlternateAnchor: v.pipe(
                          v.string(),
                          v.description('Optional - alterate match text for the specified anchor'),
                        ),
                        AnchorMode: v.pipe(
                          v.string(),
                          v.description(
                            'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
                          ),
                        ),
                        BottomAnchor: v.pipe(
                          v.string(),
                          v.description('Optional - the bottom anchor of the field'),
                        ),
                        DataType: v.pipe(
                          v.string(),
                          v.description(
                            'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
                          ),
                        ),
                        FieldID: v.pipe(
                          v.string(),
                          v.description(
                            'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
                          ),
                        ),
                        HorizontalAlignmentType: v.pipe(
                          v.string(),
                          v.description(
                            'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
                          ),
                        ),
                        Ignore: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Optional - Ignore any result items that contain a partial or complete match with these text strings',
                          ),
                        ),
                        LeftAnchor: v.pipe(
                          v.string(),
                          v.description('Optional - the left-hand anchor of the field'),
                        ),
                        MinimumCharacterCount: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Optional - the target number of digits in the field; useful for fixed-length fields',
                          ),
                        ),
                        Options: v.pipe(
                          v.string(),
                          v.description(
                            'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
                          ),
                        ),
                        TargetDigitCount: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'Optional - the target number of digits in the field; useful for fixed-length fields',
                          ),
                        ),
                        TargetFieldHeight_Relative: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description(
                            'Optional - scale factor for target field height - relative to height of field title',
                          ),
                        ),
                        TargetFieldHorizontalAdjustment: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description(
                            'Optional - horizontal adjestment in relative width of the field',
                          ),
                        ),
                        TargetFieldVerticalAdjustment: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description(
                            'Optional - vertical adjestment in relative height of the field',
                          ),
                        ),
                        TargetFieldWidth_Relative: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description(
                            'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
                          ),
                        ),
                        TopAnchor: v.pipe(
                          v.string(),
                          v.description('Optional - the top anchor of the field'),
                        ),
                        VerticalAlignmentType: v.pipe(
                          v.string(),
                          v.description(
                            'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
                          ),
                        ),
                      }),
                    ),
                    v.description('Definition of a form field for OCR data extraction from images'),
                  ),
                ),
              ),
              v.description(
                'Field definitions in the template; a field is comprised of a key/value pair',
              ),
            ),
            TableDefinitions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ColumnDefinitions: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    AllowNumericDigits: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.description(
                                        'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                                      ),
                                    ),
                                    AnchorMode: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
                                      ),
                                    ),
                                    ColumnID: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The identifier of the field; use this to identify which field is being referenced',
                                      ),
                                    ),
                                    DataType: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
                                      ),
                                    ),
                                    MinimumCharacterCount: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({
                                          type: 'integer',
                                          minimum: -2147483648,
                                          maximum: 2147483647,
                                        }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description(
                                        'Optional - the target number of digits in the field; useful for fixed-length fields',
                                      ),
                                    ),
                                    TopAnchor: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Optional - the top anchor of the column heading',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Definition of a column within a table for OCR data extraction from images',
                                ),
                              ),
                            ),
                          ),
                          v.description('Definition of the columns in the table'),
                        ),
                        TableID: v.pipe(v.string(), v.description('Optional; the ID of the table')),
                        TargetRowHeight_Relative: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description(
                            'Optional - scale factor for target row height - relative to height of column header',
                          ),
                        ),
                        TargetTableHeight_Relative: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description(
                            'Optional - scale factor for target table height - relative to maximum height of headers of columns',
                          ),
                        ),
                      }),
                    ),
                    v.description('Definition of a form table for OCR data extraction from images'),
                  ),
                ),
              ),
              v.description(
                'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
              ),
            ),
          }),
        ),
        v.description(
          'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
        ),
      ),
      recognitionmode: v.string(),
      preprocessing: v.string(),
      diagnostics: v.string(),
      language: v.string(),
    }),
  ),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: FormRecognitionResultSchema,
})

export const postOcrPhotoRecognizeFormAdvancedHandler = defineHandler({
  header: v.partial(
    v.object({
      bucketid: v.string(),
      bucketsecretkey: v.string(),
      recognitionmode: v.string(),
      preprocessing: v.string(),
      diagnostics: v.string(),
    }),
  ),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: FormRecognitionResultSchema,
})

export const postOcrPhotoRecognizeReceiptHandler = defineHandler({
  header: v.partial(
    v.object({ recognitionmode: v.string(), language: v.string(), preprocessing: v.string() }),
  ),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: ReceiptRecognitionResultSchema,
})

export const postOcrPhotoToWordsWithLocationHandler = defineHandler({
  header: v.partial(
    v.object({
      recognitionmode: v.string(),
      language: v.string(),
      preprocessing: v.string(),
      diagnostics: v.string(),
    }),
  ),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: PhotoToWordsWithLocationResultSchema,
})

export const postOcrPhotoToTextHandler = defineHandler({
  header: v.partial(v.object({ recognitionmode: v.string(), language: v.string() })),
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: ImageToTextResponseSchema,
})

export const postOcrPreprocessingImageBinarizeHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: v.string(),
})

export const postOcrPreprocessingImageBinarizeAdvancedHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: v.string(),
})

export const postOcrPreprocessingImageGetPageAngleHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: GetPageAngleResultSchema,
})

export const postOcrPreprocessingImageUnrotateHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: v.string(),
})

export const postOcrPreprocessingImageUnrotateAdvancedHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: v.string(),
})

export const postOcrPreprocessingImageUnskewHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: v.string(),
})

export const postOcrReceiptsPhotoToCsvHandler = defineHandler({
  form: v.object({
    imageFile: v.pipe(
      v.file(),
      v.description(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    ),
  }),
  response: v.object({}),
})
