import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BusinessCardRecognitionResultSchema = Schema.Struct({
  AddressString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address printed on the business card (if included on the business card)',
    }),
  ),
  BusinessName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the business printed on the business card (if included on the business card)',
    }),
  ),
  EmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address printed on the business card (if included on the business card)',
    }),
  ),
  PersonName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the person printed on the business card (if included on the business card)',
    }),
  ),
  PersonTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the person printed on the business card (if included on the business card)',
    }),
  ),
  PhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number printed on the business card (if included on the business card)',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the operation was successful, false otherwise',
    }),
  ),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time printed on the business card (if included on the business card)',
    }),
  ),
}).annotate({
  description:
    'Result of recognizing a business card, to extract the key information from the business card',
})

export type BusinessCardRecognitionResult = Schema.Schema.Type<
  typeof BusinessCardRecognitionResultSchema
>

export const PointSchema = Schema.Struct({
  X: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'X location in 2D in the image, where 0 represents the left edge of the image',
    }),
  ),
  Y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y location in 2D in the image, where 0 represents the top edge of the image',
    }),
  ),
}).annotate({
  description:
    'Point location in 2D in an image, where 0, 0 represents the top/left corner of the image',
})

export type Point = Schema.Schema.Type<typeof PointSchema>

export const OcrPhotoTextElementSchema = Schema.Struct({
  BoundingPoints: Schema.optionalKey(
    Schema.Array(PointSchema).annotate({
      description: 'Points that form the bounding polygon around the text',
    }),
  ),
  ConfidenceLevel: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
    }),
  ),
  Height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Height of the word in pixels' }),
  ),
  Text: Schema.optionalKey(Schema.String.annotate({ description: 'Text of the word' })),
  Width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Width of the word in pixels' }),
  ),
  XLeft: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'X location of the left edge of the word in pixels',
    }),
  ),
  YTop: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y location of the top edge of the word in pixels',
    }),
  ),
}).annotate({ description: 'A single text in an OCR document' })

export type OcrPhotoTextElement = Schema.Schema.Type<typeof OcrPhotoTextElementSchema>

export const FormFieldDefinitionSchema = Schema.Struct({
  AllowNumericDigits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
    }),
  ),
  AlternateAnchor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional - alterate match text for the specified anchor',
    }),
  ),
  AnchorMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
    }),
  ),
  BottomAnchor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional - the bottom anchor of the field' }),
  ),
  DataType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
    }),
  ),
  FieldID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
    }),
  ),
  HorizontalAlignmentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
    }),
  ),
  Ignore: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional - Ignore any result items that contain a partial or complete match with these text strings',
    }),
  ),
  LeftAnchor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional - the left-hand anchor of the field' }),
  ),
  MinimumCharacterCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional - the target number of digits in the field; useful for fixed-length fields',
    }),
  ),
  Options: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
    }),
  ),
  TargetDigitCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional - the target number of digits in the field; useful for fixed-length fields',
    }),
  ),
  TargetFieldHeight_Relative: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional - scale factor for target field height - relative to height of field title',
    }),
  ),
  TargetFieldHorizontalAdjustment: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Optional - horizontal adjestment in relative width of the field',
    }),
  ),
  TargetFieldVerticalAdjustment: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Optional - vertical adjestment in relative height of the field',
    }),
  ),
  TargetFieldWidth_Relative: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
    }),
  ),
  TopAnchor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional - the top anchor of the field' }),
  ),
  VerticalAlignmentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
    }),
  ),
}).annotate({ description: 'Definition of a form field for OCR data extraction from images' })

export type FormFieldDefinition = Schema.Schema.Type<typeof FormFieldDefinitionSchema>

export const FieldResultSchema = Schema.Struct({
  FieldValues: Schema.optionalKey(
    Schema.Array(OcrPhotoTextElementSchema).annotate({
      description: 'Result field value(s) extracted',
    }),
  ),
  TargetField: Schema.optionalKey(FormFieldDefinitionSchema),
}).annotate({ description: 'A pairing target field and actual value read from form' })

export type FieldResult = Schema.Schema.Type<typeof FieldResultSchema>

export const FormTableColumnDefinitionSchema = Schema.Struct({
  AllowNumericDigits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
    }),
  ),
  AnchorMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
    }),
  ),
  ColumnID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the field; use this to identify which field is being referenced',
    }),
  ),
  DataType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
    }),
  ),
  MinimumCharacterCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional - the target number of digits in the field; useful for fixed-length fields',
    }),
  ),
  TopAnchor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional - the top anchor of the column heading' }),
  ),
}).annotate({
  description: 'Definition of a column within a table for OCR data extraction from images',
})

export type FormTableColumnDefinition = Schema.Schema.Type<typeof FormTableColumnDefinitionSchema>

export const FormTableDefinitionSchema = Schema.Struct({
  ColumnDefinitions: Schema.optionalKey(
    Schema.Array(FormTableColumnDefinitionSchema).annotate({
      description: 'Definition of the columns in the table',
    }),
  ),
  TableID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional; the ID of the table' }),
  ),
  TargetRowHeight_Relative: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional - scale factor for target row height - relative to height of column header',
    }),
  ),
  TargetTableHeight_Relative: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional - scale factor for target table height - relative to maximum height of headers of columns',
    }),
  ),
}).annotate({ description: 'Definition of a form table for OCR data extraction from images' })

export type FormTableDefinition = Schema.Schema.Type<typeof FormTableDefinitionSchema>

export const FormDefinitionTemplateSchema = Schema.Struct({
  FieldDefinitions: Schema.optionalKey(
    Schema.Array(FormFieldDefinitionSchema).annotate({
      description: 'Field definitions in the template; a field is comprised of a key/value pair',
    }),
  ),
  TableDefinitions: Schema.optionalKey(
    Schema.Array(FormTableDefinitionSchema).annotate({
      description:
        'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
    }),
  ),
}).annotate({
  description:
    'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
})

export type FormDefinitionTemplate = Schema.Schema.Type<typeof FormDefinitionTemplateSchema>

export const TableCellResultSchema = Schema.Struct({
  CellValues: Schema.optionalKey(
    Schema.Array(OcrPhotoTextElementSchema).annotate({
      description: 'Result cell value(s) extracted',
    }),
  ),
  ColumnID: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the column' })),
}).annotate({ description: 'The recognition result of one cell in one row in a table of a form' })

export type TableCellResult = Schema.Schema.Type<typeof TableCellResultSchema>

export const TableRowResultSchema = Schema.Struct({
  TableRowCellsResult: Schema.optionalKey(
    Schema.Array(TableCellResultSchema).annotate({ description: 'Table cells in this row result' }),
  ),
}).annotate({ description: 'One row of data in the resulting table' })

export type TableRowResult = Schema.Schema.Type<typeof TableRowResultSchema>

export const TableResultSchema = Schema.Struct({
  TableDefinition: Schema.optionalKey(FormTableDefinitionSchema),
  TableRowsResult: Schema.optionalKey(
    Schema.Array(TableRowResultSchema).annotate({ description: 'Rows of data in the table' }),
  ),
}).annotate({ description: 'The result of reading a table via OCR from a form' })

export type TableResult = Schema.Schema.Type<typeof TableResultSchema>

export const FormRecognitionResultSchema = Schema.Struct({
  BestMatchFormSettingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional; populated when using photo/recognize/form/advanced with the Setting Name of the best-matching highest-relevance form',
    }),
  ),
  Diagnostics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Diagnostic images - default is null, enable diagnostics=true to populate this parameter with one image per field',
    }),
  ),
  FieldValueExtractionResult: Schema.optionalKey(
    Schema.Array(FieldResultSchema).annotate({
      description: 'Result of form field OCR data extraction',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the operation was successful, false otherwise',
    }),
  ),
  TableValueExtractionResults: Schema.optionalKey(
    Schema.Array(TableResultSchema).annotate({
      description: 'Result of form table OCR data extraction',
    }),
  ),
}).annotate({ description: 'The result of extracting form field values' })

export type FormRecognitionResult = Schema.Schema.Type<typeof FormRecognitionResultSchema>

export const GetPageAngleResultSchema = Schema.Struct({
  Angle: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Angle of the page in radians; 0 represents perfectly horizontal',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the operation was successful, false otherwise',
    }),
  ),
}).annotate({ description: 'Result of performing a get-page-angle operation' })

export type GetPageAngleResult = Schema.Schema.Type<typeof GetPageAngleResultSchema>

export const OcrWordElementSchema = Schema.Struct({
  BlockNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the containing block',
    }),
  ),
  ConfidenceLevel: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
    }),
  ),
  Height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Height of the word in pixels' }),
  ),
  LineNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Line number of the word' }),
  ),
  PageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Index of the containing page' }),
  ),
  ParagraphNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the containing paragraph',
    }),
  ),
  Width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Width of the word in pixels' }),
  ),
  WordNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the word in the line',
    }),
  ),
  WordText: Schema.optionalKey(Schema.String.annotate({ description: 'Text of the word' })),
  XLeft: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'X location of the left edge of the word in pixels',
    }),
  ),
  YTop: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y location of the top edge of the word in pixels',
    }),
  ),
}).annotate({ description: 'A single word in an OCR document' })

export type OcrWordElement = Schema.Schema.Type<typeof OcrWordElementSchema>

export const OcrLineElementSchema = Schema.Struct({
  LineText: Schema.optionalKey(Schema.String.annotate({ description: 'Text of the line' })),
  Words: Schema.optionalKey(
    Schema.Array(OcrWordElementSchema).annotate({ description: 'Word objects in the line' }),
  ),
}).annotate({ description: 'A contiguous line of text in an OCR document' })

export type OcrLineElement = Schema.Schema.Type<typeof OcrLineElementSchema>

export const ImageToLinesWithLocationResultSchema = Schema.Struct({
  Lines: Schema.optionalKey(
    Schema.Array(OcrLineElementSchema).annotate({ description: 'Words in the image' }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
}).annotate({ description: 'Result of an image to lines-with-location OCR operation' })

export type ImageToLinesWithLocationResult = Schema.Schema.Type<
  typeof ImageToLinesWithLocationResultSchema
>

export const ImageToTextResponseSchema = Schema.Struct({
  MeanConfidenceLevel: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
    }),
  ),
  TextResult: Schema.optionalKey(
    Schema.String.annotate({ description: 'Converted text string from the image input.' }),
  ),
}).annotate({
  description:
    'Response from an OCR to text operation.  Includes the confience rating and converted text result.',
})

export type ImageToTextResponse = Schema.Schema.Type<typeof ImageToTextResponseSchema>

export const ImageToWordsWithLocationResultSchema = Schema.Struct({
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
  Words: Schema.optionalKey(
    Schema.Array(OcrWordElementSchema).annotate({ description: 'Word elements in the image' }),
  ),
}).annotate({ description: 'Result of an image to words-with-location OCR operation' })

export type ImageToWordsWithLocationResult = Schema.Schema.Type<
  typeof ImageToWordsWithLocationResultSchema
>

export const OcrPageResultSchema = Schema.Struct({
  MeanConfidenceLevel: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
    }),
  ),
  PageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
    }),
  ),
  TextResult: Schema.optionalKey(
    Schema.String.annotate({ description: 'Converted text string from the image input.' }),
  ),
})

export type OcrPageResult = Schema.Schema.Type<typeof OcrPageResultSchema>

export const OcrPageResultWithLinesWithLocationSchema = Schema.Struct({
  Lines: Schema.optionalKey(
    Schema.Array(OcrLineElementSchema).annotate({ description: 'Word elements in the image' }),
  ),
  PageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
}).annotate({ description: 'OCR results of a page, including lines of text and their location' })

export type OcrPageResultWithLinesWithLocation = Schema.Schema.Type<
  typeof OcrPageResultWithLinesWithLocationSchema
>

export const OcrPageResultWithWordsWithLocationSchema = Schema.Struct({
  PageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
  Words: Schema.optionalKey(
    Schema.Array(OcrWordElementSchema).annotate({ description: 'Word elements in the image' }),
  ),
}).annotate({ description: 'OCR results of a page, including words of text and their location' })

export type OcrPageResultWithWordsWithLocation = Schema.Schema.Type<
  typeof OcrPageResultWithWordsWithLocationSchema
>

export const PdfToLinesWithLocationResultSchema = Schema.Struct({
  OcrPages: Schema.optionalKey(
    Schema.Array(OcrPageResultWithLinesWithLocationSchema).annotate({
      description: 'OCR results for each page',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
}).annotate({
  description:
    'Response from an OCR to lines with location operation.  Includes the confience rating and converted text result, along with the locations of the lines in the pages.',
})

export type PdfToLinesWithLocationResult = Schema.Schema.Type<
  typeof PdfToLinesWithLocationResultSchema
>

export const PdfToTextResponseSchema = Schema.Struct({
  OcrPages: Schema.optionalKey(
    Schema.Array(OcrPageResultSchema).annotate({ description: 'Page OCR results' }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
}).annotate({
  description:
    'Response from an OCR to text operation.  Includes the confidence rating and converted text result.',
})

export type PdfToTextResponse = Schema.Schema.Type<typeof PdfToTextResponseSchema>

export const PdfToWordsWithLocationResultSchema = Schema.Struct({
  OcrPages: Schema.optionalKey(
    Schema.Array(OcrPageResultWithWordsWithLocationSchema).annotate({
      description: 'OCR page results',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
}).annotate({
  description:
    'Response from an OCR to words with location operation.  Includes the confience rating and converted text result, along with the locations of the words in the pages.',
})

export type PdfToWordsWithLocationResult = Schema.Schema.Type<
  typeof PdfToWordsWithLocationResultSchema
>

export const PhotoToWordsWithLocationResultSchema = Schema.Struct({
  DiagnosticImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Typically null.  To analyze OCR performance, enable diagnostic mode by adding the HTTP header "DiagnosticMode" with the value "true".  When this is true, a diagnostic image showing the details of the OCR result will be set in PNG format into DiagnosticImage.',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if successful, false otherwise' }),
  ),
  TextElements: Schema.optionalKey(
    Schema.Array(OcrPhotoTextElementSchema).annotate({ description: 'Word elements in the image' }),
  ),
}).annotate({ description: 'Result of an photo to words-with-location OCR operation' })

export type PhotoToWordsWithLocationResult = Schema.Schema.Type<
  typeof PhotoToWordsWithLocationResultSchema
>

export const ReceiptLineItemSchema = Schema.Struct({
  ItemDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the item' }),
  ),
  ItemPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Price of the item if available' }),
  ),
}).annotate({
  description: 'Receipt line item, comprised of a product or item and a price (if available)',
})

export type ReceiptLineItem = Schema.Schema.Type<typeof ReceiptLineItemSchema>

export const ReceiptRecognitionResultSchema = Schema.Struct({
  AddressString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The address of the business printed on the receipt (if included on the receipt)',
    }),
  ),
  BusinessName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the business printed on the receipt (if included on the receipt)',
    }),
  ),
  BusinessWebsite: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The website URL of the business printed on the receipt (if included on the receipt)',
    }),
  ),
  PhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number printed on the receipt (if included on the receipt)',
    }),
  ),
  ReceiptItems: Schema.optionalKey(
    Schema.Array(ReceiptLineItemSchema).annotate({
      description:
        'The individual line items comprising the order; does not include total (see ReceiptTotal)',
    }),
  ),
  ReceiptSubTotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional; if available, the monetary value of the receipt subtotal - typically not including specialized line items such as Tax. If this value is not available, it will be 0.',
    }),
  ),
  ReceiptTotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total monetary value of the receipt (if included on the receipt)',
    }),
  ),
  Successful: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the operation was successful, false otherwise',
    }),
  ),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time printed on the receipt (if included on the receipt)',
    }),
  ),
}).annotate({
  description: 'Result of recognizing a receipt, to extract the key information from the receipt',
})

export type ReceiptRecognitionResult = Schema.Schema.Type<typeof ReceiptRecognitionResultSchema>

export const ApikeySecurityScheme = {
  description: 'API Key Authentication',
  in: 'header',
  name: 'Apikey',
  type: 'apiKey',
}

export const ImageOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        imageFile: Schema.instanceOf(File).annotate({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    },
  },
  required: true,
}
export const PdfOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        imageFile: Schema.instanceOf(File).annotate({ description: 'PDF file to perform OCR on.' }),
      }),
    },
  },
  required: true,
}

export const postOcrImageToLinesWithLocationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageToLinesWithLocationResultSchema),
})

export const postOcrImageToWordsWithLocationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageToWordsWithLocationResultSchema),
})

export const postOcrImageToTextHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      recognitionmode: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageToTextResponseSchema),
})

export const postOcrPdfToLinesWithLocationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({ description: 'PDF file to perform OCR on.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PdfToLinesWithLocationResultSchema),
})

export const postOcrPdfToWordsWithLocationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({ description: 'PDF file to perform OCR on.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PdfToWordsWithLocationResultSchema),
})

export const postOcrPdfToTextHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      recognitionmode: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({ description: 'PDF file to perform OCR on.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PdfToTextResponseSchema),
})

export const postOcrPhotoRecognizeBusinessCardHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BusinessCardRecognitionResultSchema),
})

export const postOcrPhotoRecognizeFormHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      formtemplatedefinition: Schema.optionalKey(
        Schema.Struct({
          FieldDefinitions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    AllowNumericDigits: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                        }),
                    ),
                    AlternateAnchor: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Optional - alterate match text for the specified anchor',
                      }),
                    ),
                    AnchorMode: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
                      }),
                    ),
                    BottomAnchor: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Optional - the bottom anchor of the field',
                      }),
                    ),
                    DataType: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
                      }),
                    ),
                    FieldID: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
                      }),
                    ),
                    HorizontalAlignmentType: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
                      }),
                    ),
                    Ignore: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Optional - Ignore any result items that contain a partial or complete match with these text strings',
                      }),
                    ),
                    LeftAnchor: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Optional - the left-hand anchor of the field',
                      }),
                    ),
                    MinimumCharacterCount: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'Optional - the target number of digits in the field; useful for fixed-length fields',
                        }),
                    ),
                    Options: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
                      }),
                    ),
                    TargetDigitCount: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({
                          description:
                            'Optional - the target number of digits in the field; useful for fixed-length fields',
                        }),
                    ),
                    TargetFieldHeight_Relative: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Optional - scale factor for target field height - relative to height of field title',
                        }),
                    ),
                    TargetFieldHorizontalAdjustment: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Optional - horizontal adjestment in relative width of the field',
                        }),
                    ),
                    TargetFieldVerticalAdjustment: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Optional - vertical adjestment in relative height of the field',
                        }),
                    ),
                    TargetFieldWidth_Relative: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
                        }),
                    ),
                    TopAnchor: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Optional - the top anchor of the field',
                      }),
                    ),
                    VerticalAlignmentType: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
                      }),
                    ),
                  }).annotate({
                    description: 'Definition of a form field for OCR data extraction from images',
                  }),
                ),
              ),
            ).annotate({
              description:
                'Field definitions in the template; a field is comprised of a key/value pair',
            }),
          ),
          TableDefinitions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ColumnDefinitions: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              AllowNumericDigits: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                )
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  )
                                  .annotate({
                                    description:
                                      'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                                  }),
                              ),
                              AnchorMode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
                                }),
                              ),
                              ColumnID: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The identifier of the field; use this to identify which field is being referenced',
                                }),
                              ),
                              DataType: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
                                }),
                              ),
                              MinimumCharacterCount: Schema.optionalKey(
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt32())
                                  .annotate({
                                    description:
                                      'Optional - the target number of digits in the field; useful for fixed-length fields',
                                  }),
                              ),
                              TopAnchor: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Optional - the top anchor of the column heading',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Definition of a column within a table for OCR data extraction from images',
                            }),
                          ),
                        ),
                      ).annotate({ description: 'Definition of the columns in the table' }),
                    ),
                    TableID: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Optional; the ID of the table' }),
                    ),
                    TargetRowHeight_Relative: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Optional - scale factor for target row height - relative to height of column header',
                        }),
                    ),
                    TargetTableHeight_Relative: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Optional - scale factor for target table height - relative to maximum height of headers of columns',
                        }),
                    ),
                  }).annotate({
                    description: 'Definition of a form table for OCR data extraction from images',
                  }),
                ),
              ),
            ).annotate({
              description:
                'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
            }),
          ),
        }).annotate({
          description:
            'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
        }),
      ),
      recognitionmode: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
      diagnostics: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FormRecognitionResultSchema),
})

export const postOcrPhotoRecognizeFormAdvancedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      bucketid: Schema.optionalKey(Schema.String),
      bucketsecretkey: Schema.optionalKey(Schema.String),
      recognitionmode: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
      diagnostics: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FormRecognitionResultSchema),
})

export const postOcrPhotoRecognizeReceiptHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      recognitionmode: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReceiptRecognitionResultSchema),
})

export const postOcrPhotoToWordsWithLocationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      recognitionmode: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      preprocessing: Schema.optionalKey(Schema.String),
      diagnostics: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhotoToWordsWithLocationResultSchema),
})

export const postOcrPhotoToTextHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      recognitionmode: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageToTextResponseSchema),
})

export const postOcrPreprocessingImageBinarizeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postOcrPreprocessingImageBinarizeAdvancedHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postOcrPreprocessingImageGetPageAngleHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPageAngleResultSchema),
})

export const postOcrPreprocessingImageUnrotateHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postOcrPreprocessingImageUnrotateAdvancedHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postOcrPreprocessingImageUnskewHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postOcrReceiptsPhotoToCsvHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageFile: Schema.instanceOf(File).annotate({
        description:
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
