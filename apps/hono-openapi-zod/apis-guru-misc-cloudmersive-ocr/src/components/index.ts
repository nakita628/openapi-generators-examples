import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BusinessCardRecognitionResultSchema = z
  .object({
    AddressString: z
      .string()
      .meta({
        description: 'The address printed on the business card (if included on the business card)',
      })
      .exactOptional(),
    BusinessName: z
      .string()
      .meta({
        description:
          'The name of the business printed on the business card (if included on the business card)',
      })
      .exactOptional(),
    EmailAddress: z
      .string()
      .meta({
        description:
          'The email address printed on the business card (if included on the business card)',
      })
      .exactOptional(),
    PersonName: z
      .string()
      .meta({
        description:
          'The name of the person printed on the business card (if included on the business card)',
      })
      .exactOptional(),
    PersonTitle: z
      .string()
      .meta({
        description:
          'The title of the person printed on the business card (if included on the business card)',
      })
      .exactOptional(),
    PhoneNumber: z
      .string()
      .meta({
        description:
          'The phone number printed on the business card (if included on the business card)',
      })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if the operation was successful, false otherwise' })
      .exactOptional(),
    Timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time printed on the business card (if included on the business card)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Result of recognizing a business card, to extract the key information from the business card',
  })
  .meta({ ref: 'BusinessCardRecognitionResult' })

export type BusinessCardRecognitionResult = z.infer<typeof BusinessCardRecognitionResultSchema>

export const PointSchema = z
  .object({
    X: z
      .int32()
      .meta({
        description: 'X location in 2D in the image, where 0 represents the left edge of the image',
      })
      .exactOptional(),
    Y: z
      .int32()
      .meta({
        description: 'Y location in 2D in the image, where 0 represents the top edge of the image',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Point location in 2D in an image, where 0, 0 represents the top/left corner of the image',
  })
  .meta({ ref: 'Point' })

export type Point = z.infer<typeof PointSchema>

export const OcrPhotoTextElementSchema = z
  .object({
    BoundingPoints: z
      .array(PointSchema)
      .meta({ description: 'Points that form the bounding polygon around the text' })
      .exactOptional(),
    ConfidenceLevel: z
      .number()
      .meta({
        description:
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
      })
      .exactOptional(),
    Height: z.int32().meta({ description: 'Height of the word in pixels' }).exactOptional(),
    Text: z.string().meta({ description: 'Text of the word' }).exactOptional(),
    Width: z.int32().meta({ description: 'Width of the word in pixels' }).exactOptional(),
    XLeft: z
      .int32()
      .meta({ description: 'X location of the left edge of the word in pixels' })
      .exactOptional(),
    YTop: z
      .int32()
      .meta({ description: 'Y location of the top edge of the word in pixels' })
      .exactOptional(),
  })
  .meta({ description: 'A single text in an OCR document' })
  .meta({ ref: 'OcrPhotoTextElement' })

export type OcrPhotoTextElement = z.infer<typeof OcrPhotoTextElementSchema>

export const FormFieldDefinitionSchema = z
  .object({
    AllowNumericDigits: z
      .boolean()
      .meta({
        description:
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
      })
      .exactOptional(),
    AlternateAnchor: z
      .string()
      .meta({ description: 'Optional - alterate match text for the specified anchor' })
      .exactOptional(),
    AnchorMode: z
      .string()
      .meta({
        description:
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
      })
      .exactOptional(),
    BottomAnchor: z
      .string()
      .meta({ description: 'Optional - the bottom anchor of the field' })
      .exactOptional(),
    DataType: z
      .string()
      .meta({
        description:
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
      })
      .exactOptional(),
    FieldID: z
      .string()
      .meta({
        description:
          'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
      })
      .exactOptional(),
    HorizontalAlignmentType: z
      .string()
      .meta({
        description:
          'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
      })
      .exactOptional(),
    Ignore: z
      .array(z.string())
      .meta({
        description:
          'Optional - Ignore any result items that contain a partial or complete match with these text strings',
      })
      .exactOptional(),
    LeftAnchor: z
      .string()
      .meta({ description: 'Optional - the left-hand anchor of the field' })
      .exactOptional(),
    MinimumCharacterCount: z
      .int32()
      .meta({
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      })
      .exactOptional(),
    Options: z
      .string()
      .meta({
        description:
          'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
      })
      .exactOptional(),
    TargetDigitCount: z
      .int32()
      .meta({
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      })
      .exactOptional(),
    TargetFieldHeight_Relative: z
      .number()
      .meta({
        description:
          'Optional - scale factor for target field height - relative to height of field title',
      })
      .exactOptional(),
    TargetFieldHorizontalAdjustment: z
      .number()
      .meta({ description: 'Optional - horizontal adjestment in relative width of the field' })
      .exactOptional(),
    TargetFieldVerticalAdjustment: z
      .number()
      .meta({ description: 'Optional - vertical adjestment in relative height of the field' })
      .exactOptional(),
    TargetFieldWidth_Relative: z
      .number()
      .meta({
        description:
          'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
      })
      .exactOptional(),
    TopAnchor: z
      .string()
      .meta({ description: 'Optional - the top anchor of the field' })
      .exactOptional(),
    VerticalAlignmentType: z
      .string()
      .meta({
        description:
          'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of a form field for OCR data extraction from images' })
  .meta({ ref: 'FormFieldDefinition' })

export type FormFieldDefinition = z.infer<typeof FormFieldDefinitionSchema>

export const FieldResultSchema = z
  .object({
    FieldValues: z
      .array(OcrPhotoTextElementSchema)
      .meta({ description: 'Result field value(s) extracted' })
      .exactOptional(),
    TargetField: FormFieldDefinitionSchema.exactOptional(),
  })
  .meta({ description: 'A pairing target field and actual value read from form' })
  .meta({ ref: 'FieldResult' })

export type FieldResult = z.infer<typeof FieldResultSchema>

export const FormTableColumnDefinitionSchema = z
  .object({
    AllowNumericDigits: z
      .boolean()
      .meta({
        description:
          'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
      })
      .exactOptional(),
    AnchorMode: z
      .string()
      .meta({
        description:
          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
      })
      .exactOptional(),
    ColumnID: z
      .string()
      .meta({
        description:
          'The identifier of the field; use this to identify which field is being referenced',
      })
      .exactOptional(),
    DataType: z
      .string()
      .meta({
        description:
          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
      })
      .exactOptional(),
    MinimumCharacterCount: z
      .int32()
      .meta({
        description:
          'Optional - the target number of digits in the field; useful for fixed-length fields',
      })
      .exactOptional(),
    TopAnchor: z
      .string()
      .meta({ description: 'Optional - the top anchor of the column heading' })
      .exactOptional(),
  })
  .meta({
    description: 'Definition of a column within a table for OCR data extraction from images',
  })
  .meta({ ref: 'FormTableColumnDefinition' })

export type FormTableColumnDefinition = z.infer<typeof FormTableColumnDefinitionSchema>

export const FormTableDefinitionSchema = z
  .object({
    ColumnDefinitions: z
      .array(FormTableColumnDefinitionSchema)
      .meta({ description: 'Definition of the columns in the table' })
      .exactOptional(),
    TableID: z.string().meta({ description: 'Optional; the ID of the table' }).exactOptional(),
    TargetRowHeight_Relative: z
      .number()
      .meta({
        description:
          'Optional - scale factor for target row height - relative to height of column header',
      })
      .exactOptional(),
    TargetTableHeight_Relative: z
      .number()
      .meta({
        description:
          'Optional - scale factor for target table height - relative to maximum height of headers of columns',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of a form table for OCR data extraction from images' })
  .meta({ ref: 'FormTableDefinition' })

export type FormTableDefinition = z.infer<typeof FormTableDefinitionSchema>

export const FormDefinitionTemplateSchema = z
  .object({
    FieldDefinitions: z
      .array(FormFieldDefinitionSchema)
      .meta({
        description: 'Field definitions in the template; a field is comprised of a key/value pair',
      })
      .exactOptional(),
    TableDefinitions: z
      .array(FormTableDefinitionSchema)
      .meta({
        description:
          'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
  })
  .meta({ ref: 'FormDefinitionTemplate' })

export type FormDefinitionTemplate = z.infer<typeof FormDefinitionTemplateSchema>

export const TableCellResultSchema = z
  .object({
    CellValues: z
      .array(OcrPhotoTextElementSchema)
      .meta({ description: 'Result cell value(s) extracted' })
      .exactOptional(),
    ColumnID: z.string().meta({ description: 'The ID of the column' }).exactOptional(),
  })
  .meta({ description: 'The recognition result of one cell in one row in a table of a form' })
  .meta({ ref: 'TableCellResult' })

export type TableCellResult = z.infer<typeof TableCellResultSchema>

export const TableRowResultSchema = z
  .object({
    TableRowCellsResult: z
      .array(TableCellResultSchema)
      .meta({ description: 'Table cells in this row result' })
      .exactOptional(),
  })
  .meta({ description: 'One row of data in the resulting table' })
  .meta({ ref: 'TableRowResult' })

export type TableRowResult = z.infer<typeof TableRowResultSchema>

export const TableResultSchema = z
  .object({
    TableDefinition: FormTableDefinitionSchema.exactOptional(),
    TableRowsResult: z
      .array(TableRowResultSchema)
      .meta({ description: 'Rows of data in the table' })
      .exactOptional(),
  })
  .meta({ description: 'The result of reading a table via OCR from a form' })
  .meta({ ref: 'TableResult' })

export type TableResult = z.infer<typeof TableResultSchema>

export const FormRecognitionResultSchema = z
  .object({
    BestMatchFormSettingName: z
      .string()
      .meta({
        description:
          'Optional; populated when using photo/recognize/form/advanced with the Setting Name of the best-matching highest-relevance form',
      })
      .exactOptional(),
    Diagnostics: z
      .array(z.string())
      .meta({
        description:
          'Diagnostic images - default is null, enable diagnostics=true to populate this parameter with one image per field',
      })
      .exactOptional(),
    FieldValueExtractionResult: z
      .array(FieldResultSchema)
      .meta({ description: 'Result of form field OCR data extraction' })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if the operation was successful, false otherwise' })
      .exactOptional(),
    TableValueExtractionResults: z
      .array(TableResultSchema)
      .meta({ description: 'Result of form table OCR data extraction' })
      .exactOptional(),
  })
  .meta({ description: 'The result of extracting form field values' })
  .meta({ ref: 'FormRecognitionResult' })

export type FormRecognitionResult = z.infer<typeof FormRecognitionResultSchema>

export const GetPageAngleResultSchema = z
  .object({
    Angle: z
      .number()
      .meta({ description: 'Angle of the page in radians; 0 represents perfectly horizontal' })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if the operation was successful, false otherwise' })
      .exactOptional(),
  })
  .meta({ description: 'Result of performing a get-page-angle operation' })
  .meta({ ref: 'GetPageAngleResult' })

export type GetPageAngleResult = z.infer<typeof GetPageAngleResultSchema>

export const OcrWordElementSchema = z
  .object({
    BlockNumber: z.int32().meta({ description: 'Index of the containing block' }).exactOptional(),
    ConfidenceLevel: z
      .number()
      .meta({
        description:
          'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
      })
      .exactOptional(),
    Height: z.int32().meta({ description: 'Height of the word in pixels' }).exactOptional(),
    LineNumber: z.int32().meta({ description: 'Line number of the word' }).exactOptional(),
    PageNumber: z.int32().meta({ description: 'Index of the containing page' }).exactOptional(),
    ParagraphNumber: z
      .int32()
      .meta({ description: 'Index of the containing paragraph' })
      .exactOptional(),
    Width: z.int32().meta({ description: 'Width of the word in pixels' }).exactOptional(),
    WordNumber: z.int32().meta({ description: 'Index of the word in the line' }).exactOptional(),
    WordText: z.string().meta({ description: 'Text of the word' }).exactOptional(),
    XLeft: z
      .int32()
      .meta({ description: 'X location of the left edge of the word in pixels' })
      .exactOptional(),
    YTop: z
      .int32()
      .meta({ description: 'Y location of the top edge of the word in pixels' })
      .exactOptional(),
  })
  .meta({ description: 'A single word in an OCR document' })
  .meta({ ref: 'OcrWordElement' })

export type OcrWordElement = z.infer<typeof OcrWordElementSchema>

export const OcrLineElementSchema = z
  .object({
    LineText: z.string().meta({ description: 'Text of the line' }).exactOptional(),
    Words: z
      .array(OcrWordElementSchema)
      .meta({ description: 'Word objects in the line' })
      .exactOptional(),
  })
  .meta({ description: 'A contiguous line of text in an OCR document' })
  .meta({ ref: 'OcrLineElement' })

export type OcrLineElement = z.infer<typeof OcrLineElementSchema>

export const ImageToLinesWithLocationResultSchema = z
  .object({
    Lines: z
      .array(OcrLineElementSchema)
      .meta({ description: 'Words in the image' })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
  })
  .meta({ description: 'Result of an image to lines-with-location OCR operation' })
  .meta({ ref: 'ImageToLinesWithLocationResult' })

export type ImageToLinesWithLocationResult = z.infer<typeof ImageToLinesWithLocationResultSchema>

export const ImageToTextResponseSchema = z
  .object({
    MeanConfidenceLevel: z
      .float32()
      .meta({
        description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
      })
      .exactOptional(),
    TextResult: z
      .string()
      .meta({ description: 'Converted text string from the image input.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response from an OCR to text operation.  Includes the confience rating and converted text result.',
  })
  .meta({ ref: 'ImageToTextResponse' })

export type ImageToTextResponse = z.infer<typeof ImageToTextResponseSchema>

export const ImageToWordsWithLocationResultSchema = z
  .object({
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
    Words: z
      .array(OcrWordElementSchema)
      .meta({ description: 'Word elements in the image' })
      .exactOptional(),
  })
  .meta({ description: 'Result of an image to words-with-location OCR operation' })
  .meta({ ref: 'ImageToWordsWithLocationResult' })

export type ImageToWordsWithLocationResult = z.infer<typeof ImageToWordsWithLocationResultSchema>

export const OcrPageResultSchema = z
  .object({
    MeanConfidenceLevel: z
      .float32()
      .meta({
        description: 'Confidence level rating of the OCR operation; ratings above 80% are strong.',
      })
      .exactOptional(),
    PageNumber: z
      .int32()
      .meta({
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      })
      .exactOptional(),
    TextResult: z
      .string()
      .meta({ description: 'Converted text string from the image input.' })
      .exactOptional(),
  })
  .meta({ ref: 'OcrPageResult' })

export type OcrPageResult = z.infer<typeof OcrPageResultSchema>

export const OcrPageResultWithLinesWithLocationSchema = z
  .object({
    Lines: z
      .array(OcrLineElementSchema)
      .meta({ description: 'Word elements in the image' })
      .exactOptional(),
    PageNumber: z
      .int32()
      .meta({
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
  })
  .meta({ description: 'OCR results of a page, including lines of text and their location' })
  .meta({ ref: 'OcrPageResultWithLinesWithLocation' })

export type OcrPageResultWithLinesWithLocation = z.infer<
  typeof OcrPageResultWithLinesWithLocationSchema
>

export const OcrPageResultWithWordsWithLocationSchema = z
  .object({
    PageNumber: z
      .int32()
      .meta({
        description:
          'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
      })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
    Words: z
      .array(OcrWordElementSchema)
      .meta({ description: 'Word elements in the image' })
      .exactOptional(),
  })
  .meta({ description: 'OCR results of a page, including words of text and their location' })
  .meta({ ref: 'OcrPageResultWithWordsWithLocation' })

export type OcrPageResultWithWordsWithLocation = z.infer<
  typeof OcrPageResultWithWordsWithLocationSchema
>

export const PdfToLinesWithLocationResultSchema = z
  .object({
    OcrPages: z
      .array(OcrPageResultWithLinesWithLocationSchema)
      .meta({ description: 'OCR results for each page' })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response from an OCR to lines with location operation.  Includes the confience rating and converted text result, along with the locations of the lines in the pages.',
  })
  .meta({ ref: 'PdfToLinesWithLocationResult' })

export type PdfToLinesWithLocationResult = z.infer<typeof PdfToLinesWithLocationResultSchema>

export const PdfToTextResponseSchema = z
  .object({
    OcrPages: z
      .array(OcrPageResultSchema)
      .meta({ description: 'Page OCR results' })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response from an OCR to text operation.  Includes the confidence rating and converted text result.',
  })
  .meta({ ref: 'PdfToTextResponse' })

export type PdfToTextResponse = z.infer<typeof PdfToTextResponseSchema>

export const PdfToWordsWithLocationResultSchema = z
  .object({
    OcrPages: z
      .array(OcrPageResultWithWordsWithLocationSchema)
      .meta({ description: 'OCR page results' })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response from an OCR to words with location operation.  Includes the confience rating and converted text result, along with the locations of the words in the pages.',
  })
  .meta({ ref: 'PdfToWordsWithLocationResult' })

export type PdfToWordsWithLocationResult = z.infer<typeof PdfToWordsWithLocationResultSchema>

export const PhotoToWordsWithLocationResultSchema = z
  .object({
    DiagnosticImage: z
      .string()
      .meta({
        description:
          'Typically null.  To analyze OCR performance, enable diagnostic mode by adding the HTTP header "DiagnosticMode" with the value "true".  When this is true, a diagnostic image showing the details of the OCR result will be set in PNG format into DiagnosticImage.',
      })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if successful, false otherwise' })
      .exactOptional(),
    TextElements: z
      .array(OcrPhotoTextElementSchema)
      .meta({ description: 'Word elements in the image' })
      .exactOptional(),
  })
  .meta({ description: 'Result of an photo to words-with-location OCR operation' })
  .meta({ ref: 'PhotoToWordsWithLocationResult' })

export type PhotoToWordsWithLocationResult = z.infer<typeof PhotoToWordsWithLocationResultSchema>

export const ReceiptLineItemSchema = z
  .object({
    ItemDescription: z.string().meta({ description: 'Description of the item' }).exactOptional(),
    ItemPrice: z.number().meta({ description: 'Price of the item if available' }).exactOptional(),
  })
  .meta({
    description: 'Receipt line item, comprised of a product or item and a price (if available)',
  })
  .meta({ ref: 'ReceiptLineItem' })

export type ReceiptLineItem = z.infer<typeof ReceiptLineItemSchema>

export const ReceiptRecognitionResultSchema = z
  .object({
    AddressString: z
      .string()
      .meta({
        description:
          'The address of the business printed on the receipt (if included on the receipt)',
      })
      .exactOptional(),
    BusinessName: z
      .string()
      .meta({
        description: 'The name of the business printed on the receipt (if included on the receipt)',
      })
      .exactOptional(),
    BusinessWebsite: z
      .string()
      .meta({
        description:
          'The website URL of the business printed on the receipt (if included on the receipt)',
      })
      .exactOptional(),
    PhoneNumber: z
      .string()
      .meta({ description: 'The phone number printed on the receipt (if included on the receipt)' })
      .exactOptional(),
    ReceiptItems: z
      .array(ReceiptLineItemSchema)
      .meta({
        description:
          'The individual line items comprising the order; does not include total (see ReceiptTotal)',
      })
      .exactOptional(),
    ReceiptSubTotal: z
      .number()
      .meta({
        description:
          'Optional; if available, the monetary value of the receipt subtotal - typically not including specialized line items such as Tax. If this value is not available, it will be 0.',
      })
      .exactOptional(),
    ReceiptTotal: z
      .number()
      .meta({ description: 'The total monetary value of the receipt (if included on the receipt)' })
      .exactOptional(),
    Successful: z
      .boolean()
      .meta({ description: 'True if the operation was successful, false otherwise' })
      .exactOptional(),
    Timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time printed on the receipt (if included on the receipt)',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Result of recognizing a receipt, to extract the key information from the receipt',
  })
  .meta({ ref: 'ReceiptRecognitionResult' })

export type ReceiptRecognitionResult = z.infer<typeof ReceiptRecognitionResultSchema>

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
        z.object({
          imageFile: z
            .file()
            .meta({
              description:
                'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
            }),
        }),
      ),
    },
  },
  required: true,
}
export const PdfOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({ imageFile: z.file().meta({ description: 'PDF file to perform OCR on.' }) }),
      ),
    },
  },
  required: true,
}
