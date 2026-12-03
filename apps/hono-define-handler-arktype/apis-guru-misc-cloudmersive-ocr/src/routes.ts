import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BusinessCardRecognitionResultSchema = type({
  'AddressString?': type('string').describe(
    'The address printed on the business card (if included on the business card)',
  ),
  'BusinessName?': type('string').describe(
    'The name of the business printed on the business card (if included on the business card)',
  ),
  'EmailAddress?': type('string').describe(
    'The email address printed on the business card (if included on the business card)',
  ),
  'PersonName?': type('string').describe(
    'The name of the person printed on the business card (if included on the business card)',
  ),
  'PersonTitle?': type('string').describe(
    'The title of the person printed on the business card (if included on the business card)',
  ),
  'PhoneNumber?': type('string').describe(
    'The phone number printed on the business card (if included on the business card)',
  ),
  'Successful?': type('boolean').describe('True if the operation was successful, false otherwise'),
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time printed on the business card (if included on the business card)'),
}).describe(
  'Result of recognizing a business card, to extract the key information from the business card',
)

export type BusinessCardRecognitionResult = typeof BusinessCardRecognitionResultSchema.infer

export const PointSchema = type({
  'X?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X location in 2D in the image, where 0 represents the left edge of the image',
  ),
  'Y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y location in 2D in the image, where 0 represents the top edge of the image',
  ),
}).describe(
  'Point location in 2D in an image, where 0, 0 represents the top/left corner of the image',
)

export type Point = typeof PointSchema.infer

export const OcrPhotoTextElementSchema = type({
  'BoundingPoints?': type(PointSchema)
    .array()
    .describe('Points that form the bounding polygon around the text'),
  'ConfidenceLevel?': type('number').describe(
    'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
  ),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the word in pixels',
  ),
  'Text?': type('string').describe('Text of the word'),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the word in pixels',
  ),
  'XLeft?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X location of the left edge of the word in pixels',
  ),
  'YTop?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y location of the top edge of the word in pixels',
  ),
}).describe('A single text in an OCR document')

export type OcrPhotoTextElement = typeof OcrPhotoTextElementSchema.infer

export const FormFieldDefinitionSchema = type({
  'AllowNumericDigits?': type('boolean').describe(
    'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
  ),
  'AlternateAnchor?': type('string').describe(
    'Optional - alterate match text for the specified anchor',
  ),
  'AnchorMode?': type('string').describe(
    'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
  ),
  'BottomAnchor?': type('string').describe('Optional - the bottom anchor of the field'),
  'DataType?': type('string').describe(
    'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
  ),
  'FieldID?': type('string').describe(
    'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
  ),
  'HorizontalAlignmentType?': type('string').describe(
    'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
  ),
  'Ignore?': type('string[]').describe(
    'Optional - Ignore any result items that contain a partial or complete match with these text strings',
  ),
  'LeftAnchor?': type('string').describe('Optional - the left-hand anchor of the field'),
  'MinimumCharacterCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Optional - the target number of digits in the field; useful for fixed-length fields'),
  'Options?': type('string').describe(
    'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
  ),
  'TargetDigitCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Optional - the target number of digits in the field; useful for fixed-length fields'),
  'TargetFieldHeight_Relative?': type('number').describe(
    'Optional - scale factor for target field height - relative to height of field title',
  ),
  'TargetFieldHorizontalAdjustment?': type('number').describe(
    'Optional - horizontal adjestment in relative width of the field',
  ),
  'TargetFieldVerticalAdjustment?': type('number').describe(
    'Optional - vertical adjestment in relative height of the field',
  ),
  'TargetFieldWidth_Relative?': type('number').describe(
    'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
  ),
  'TopAnchor?': type('string').describe('Optional - the top anchor of the field'),
  'VerticalAlignmentType?': type('string').describe(
    'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
  ),
}).describe('Definition of a form field for OCR data extraction from images')

export type FormFieldDefinition = typeof FormFieldDefinitionSchema.infer

export const FieldResultSchema = type({
  'FieldValues?': type(OcrPhotoTextElementSchema)
    .array()
    .describe('Result field value(s) extracted'),
  'TargetField?': FormFieldDefinitionSchema,
}).describe('A pairing target field and actual value read from form')

export type FieldResult = typeof FieldResultSchema.infer

export const FormTableColumnDefinitionSchema = type({
  'AllowNumericDigits?': type('boolean').describe(
    'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
  ),
  'AnchorMode?': type('string').describe(
    'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
  ),
  'ColumnID?': type('string').describe(
    'The identifier of the field; use this to identify which field is being referenced',
  ),
  'DataType?': type('string').describe(
    'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
  ),
  'MinimumCharacterCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Optional - the target number of digits in the field; useful for fixed-length fields'),
  'TopAnchor?': type('string').describe('Optional - the top anchor of the column heading'),
}).describe('Definition of a column within a table for OCR data extraction from images')

export type FormTableColumnDefinition = typeof FormTableColumnDefinitionSchema.infer

export const FormTableDefinitionSchema = type({
  'ColumnDefinitions?': type(FormTableColumnDefinitionSchema)
    .array()
    .describe('Definition of the columns in the table'),
  'TableID?': type('string').describe('Optional; the ID of the table'),
  'TargetRowHeight_Relative?': type('number').describe(
    'Optional - scale factor for target row height - relative to height of column header',
  ),
  'TargetTableHeight_Relative?': type('number').describe(
    'Optional - scale factor for target table height - relative to maximum height of headers of columns',
  ),
}).describe('Definition of a form table for OCR data extraction from images')

export type FormTableDefinition = typeof FormTableDefinitionSchema.infer

export const FormDefinitionTemplateSchema = type({
  'FieldDefinitions?': type(FormFieldDefinitionSchema)
    .array()
    .describe('Field definitions in the template; a field is comprised of a key/value pair'),
  'TableDefinitions?': type(FormTableDefinitionSchema)
    .array()
    .describe(
      'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
    ),
}).describe(
  'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
)

export type FormDefinitionTemplate = typeof FormDefinitionTemplateSchema.infer

export const TableCellResultSchema = type({
  'CellValues?': type(OcrPhotoTextElementSchema).array().describe('Result cell value(s) extracted'),
  'ColumnID?': type('string').describe('The ID of the column'),
}).describe('The recognition result of one cell in one row in a table of a form')

export type TableCellResult = typeof TableCellResultSchema.infer

export const TableRowResultSchema = type({
  'TableRowCellsResult?': type(TableCellResultSchema)
    .array()
    .describe('Table cells in this row result'),
}).describe('One row of data in the resulting table')

export type TableRowResult = typeof TableRowResultSchema.infer

export const TableResultSchema = type({
  'TableDefinition?': FormTableDefinitionSchema,
  'TableRowsResult?': type(TableRowResultSchema).array().describe('Rows of data in the table'),
}).describe('The result of reading a table via OCR from a form')

export type TableResult = typeof TableResultSchema.infer

export const FormRecognitionResultSchema = type({
  'BestMatchFormSettingName?': type('string').describe(
    'Optional; populated when using photo/recognize/form/advanced with the Setting Name of the best-matching highest-relevance form',
  ),
  'Diagnostics?': type('string[]').describe(
    'Diagnostic images - default is null, enable diagnostics=true to populate this parameter with one image per field',
  ),
  'FieldValueExtractionResult?': type(FieldResultSchema)
    .array()
    .describe('Result of form field OCR data extraction'),
  'Successful?': type('boolean').describe('True if the operation was successful, false otherwise'),
  'TableValueExtractionResults?': type(TableResultSchema)
    .array()
    .describe('Result of form table OCR data extraction'),
}).describe('The result of extracting form field values')

export type FormRecognitionResult = typeof FormRecognitionResultSchema.infer

export const GetPageAngleResultSchema = type({
  'Angle?': type('number').describe(
    'Angle of the page in radians; 0 represents perfectly horizontal',
  ),
  'Successful?': type('boolean').describe('True if the operation was successful, false otherwise'),
}).describe('Result of performing a get-page-angle operation')

export type GetPageAngleResult = typeof GetPageAngleResultSchema.infer

export const OcrWordElementSchema = type({
  'BlockNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the containing block',
  ),
  'ConfidenceLevel?': type('number').describe(
    'Confidence level of the machine learning result; possible values are 0.0 (lowest accuracy) - 1.0 (highest accuracy)',
  ),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the word in pixels',
  ),
  'LineNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Line number of the word',
  ),
  'PageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the containing page',
  ),
  'ParagraphNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the containing paragraph',
  ),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the word in pixels',
  ),
  'WordNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the word in the line',
  ),
  'WordText?': type('string').describe('Text of the word'),
  'XLeft?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X location of the left edge of the word in pixels',
  ),
  'YTop?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y location of the top edge of the word in pixels',
  ),
}).describe('A single word in an OCR document')

export type OcrWordElement = typeof OcrWordElementSchema.infer

export const OcrLineElementSchema = type({
  'LineText?': type('string').describe('Text of the line'),
  'Words?': type(OcrWordElementSchema).array().describe('Word objects in the line'),
}).describe('A contiguous line of text in an OCR document')

export type OcrLineElement = typeof OcrLineElementSchema.infer

export const ImageToLinesWithLocationResultSchema = type({
  'Lines?': type(OcrLineElementSchema).array().describe('Words in the image'),
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
}).describe('Result of an image to lines-with-location OCR operation')

export type ImageToLinesWithLocationResult = typeof ImageToLinesWithLocationResultSchema.infer

export const ImageToTextResponseSchema = type({
  'MeanConfidenceLevel?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence level rating of the OCR operation; ratings above 80% are strong.'),
  'TextResult?': type('string').describe('Converted text string from the image input.'),
}).describe(
  'Response from an OCR to text operation.  Includes the confience rating and converted text result.',
)

export type ImageToTextResponse = typeof ImageToTextResponseSchema.infer

export const ImageToWordsWithLocationResultSchema = type({
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
  'Words?': type(OcrWordElementSchema).array().describe('Word elements in the image'),
}).describe('Result of an image to words-with-location OCR operation')

export type ImageToWordsWithLocationResult = typeof ImageToWordsWithLocationResultSchema.infer

export const OcrPageResultSchema = type({
  'MeanConfidenceLevel?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence level rating of the OCR operation; ratings above 80% are strong.'),
  'PageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
  ),
  'TextResult?': type('string').describe('Converted text string from the image input.'),
})

export type OcrPageResult = typeof OcrPageResultSchema.infer

export const OcrPageResultWithLinesWithLocationSchema = type({
  'Lines?': type(OcrLineElementSchema).array().describe('Word elements in the image'),
  'PageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
  ),
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
}).describe('OCR results of a page, including lines of text and their location')

export type OcrPageResultWithLinesWithLocation =
  typeof OcrPageResultWithLinesWithLocationSchema.infer

export const OcrPageResultWithWordsWithLocationSchema = type({
  'PageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page number of the page that was OCR-ed, starting with 1 for the first page in the PDF file',
  ),
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
  'Words?': type(OcrWordElementSchema).array().describe('Word elements in the image'),
}).describe('OCR results of a page, including words of text and their location')

export type OcrPageResultWithWordsWithLocation =
  typeof OcrPageResultWithWordsWithLocationSchema.infer

export const PdfToLinesWithLocationResultSchema = type({
  'OcrPages?': type(OcrPageResultWithLinesWithLocationSchema)
    .array()
    .describe('OCR results for each page'),
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
}).describe(
  'Response from an OCR to lines with location operation.  Includes the confience rating and converted text result, along with the locations of the lines in the pages.',
)

export type PdfToLinesWithLocationResult = typeof PdfToLinesWithLocationResultSchema.infer

export const PdfToTextResponseSchema = type({
  'OcrPages?': type(OcrPageResultSchema).array().describe('Page OCR results'),
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
}).describe(
  'Response from an OCR to text operation.  Includes the confidence rating and converted text result.',
)

export type PdfToTextResponse = typeof PdfToTextResponseSchema.infer

export const PdfToWordsWithLocationResultSchema = type({
  'OcrPages?': type(OcrPageResultWithWordsWithLocationSchema).array().describe('OCR page results'),
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
}).describe(
  'Response from an OCR to words with location operation.  Includes the confience rating and converted text result, along with the locations of the words in the pages.',
)

export type PdfToWordsWithLocationResult = typeof PdfToWordsWithLocationResultSchema.infer

export const PhotoToWordsWithLocationResultSchema = type({
  'DiagnosticImage?': type('string').describe(
    'Typically null.  To analyze OCR performance, enable diagnostic mode by adding the HTTP header "DiagnosticMode" with the value "true".  When this is true, a diagnostic image showing the details of the OCR result will be set in PNG format into DiagnosticImage.',
  ),
  'Successful?': type('boolean').describe('True if successful, false otherwise'),
  'TextElements?': type(OcrPhotoTextElementSchema).array().describe('Word elements in the image'),
}).describe('Result of an photo to words-with-location OCR operation')

export type PhotoToWordsWithLocationResult = typeof PhotoToWordsWithLocationResultSchema.infer

export const ReceiptLineItemSchema = type({
  'ItemDescription?': type('string').describe('Description of the item'),
  'ItemPrice?': type('number').describe('Price of the item if available'),
}).describe('Receipt line item, comprised of a product or item and a price (if available)')

export type ReceiptLineItem = typeof ReceiptLineItemSchema.infer

export const ReceiptRecognitionResultSchema = type({
  'AddressString?': type('string').describe(
    'The address of the business printed on the receipt (if included on the receipt)',
  ),
  'BusinessName?': type('string').describe(
    'The name of the business printed on the receipt (if included on the receipt)',
  ),
  'BusinessWebsite?': type('string').describe(
    'The website URL of the business printed on the receipt (if included on the receipt)',
  ),
  'PhoneNumber?': type('string').describe(
    'The phone number printed on the receipt (if included on the receipt)',
  ),
  'ReceiptItems?': type(ReceiptLineItemSchema)
    .array()
    .describe(
      'The individual line items comprising the order; does not include total (see ReceiptTotal)',
    ),
  'ReceiptSubTotal?': type('number').describe(
    'Optional; if available, the monetary value of the receipt subtotal - typically not including specialized line items such as Tax. If this value is not available, it will be 0.',
  ),
  'ReceiptTotal?': type('number').describe(
    'The total monetary value of the receipt (if included on the receipt)',
  ),
  'Successful?': type('boolean').describe('True if the operation was successful, false otherwise'),
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time printed on the receipt (if included on the receipt)'),
}).describe('Result of recognizing a receipt, to extract the key information from the receipt')

export type ReceiptRecognitionResult = typeof ReceiptRecognitionResultSchema.infer

export const ApikeySecurityScheme = {
  description: 'API Key Authentication',
  in: 'header',
  name: 'Apikey',
  type: 'apiKey',
}

export const ImageOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    },
  },
  required: true,
}
export const PdfOcrPostRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({ imageFile: type('File').describe('PDF file to perform OCR on.') }),
    },
  },
  required: true,
}

export const postOcrImageToLinesWithLocationHandler = defineHandler({
  header: { '~standard': type({ 'language?': 'string', 'preprocessing?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImageToLinesWithLocationResultSchema['~standard'] },
})

export const postOcrImageToWordsWithLocationHandler = defineHandler({
  header: { '~standard': type({ 'language?': 'string', 'preprocessing?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImageToWordsWithLocationResultSchema['~standard'] },
})

export const postOcrImageToTextHandler = defineHandler({
  header: {
    '~standard': type({
      'recognitionmode?': 'string',
      'language?': 'string',
      'preprocessing?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImageToTextResponseSchema['~standard'] },
})

export const postOcrPdfToLinesWithLocationHandler = defineHandler({
  header: { '~standard': type({ 'language?': 'string', 'preprocessing?': 'string' })['~standard'] },
  form: {
    '~standard': type({ imageFile: type('File').describe('PDF file to perform OCR on.') })[
      '~standard'
    ],
  },
  response: { '~standard': PdfToLinesWithLocationResultSchema['~standard'] },
})

export const postOcrPdfToWordsWithLocationHandler = defineHandler({
  header: { '~standard': type({ 'language?': 'string', 'preprocessing?': 'string' })['~standard'] },
  form: {
    '~standard': type({ imageFile: type('File').describe('PDF file to perform OCR on.') })[
      '~standard'
    ],
  },
  response: { '~standard': PdfToWordsWithLocationResultSchema['~standard'] },
})

export const postOcrPdfToTextHandler = defineHandler({
  header: {
    '~standard': type({
      'recognitionmode?': 'string',
      'language?': 'string',
      'preprocessing?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({ imageFile: type('File').describe('PDF file to perform OCR on.') })[
      '~standard'
    ],
  },
  response: { '~standard': PdfToTextResponseSchema['~standard'] },
})

export const postOcrPhotoRecognizeBusinessCardHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': BusinessCardRecognitionResultSchema['~standard'] },
})

export const postOcrPhotoRecognizeFormHandler = defineHandler({
  header: {
    '~standard': type({
      'formtemplatedefinition?': type({
        'FieldDefinitions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'AllowNumericDigits?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                  ),
                'AlternateAnchor?': type('string').describe(
                  'Optional - alterate match text for the specified anchor',
                ),
                'AnchorMode?': type('string').describe(
                  'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match) and Horizontal (anchor must be laid out horizontally).  Default is Partial.',
                ),
                'BottomAnchor?': type('string').describe(
                  'Optional - the bottom anchor of the field',
                ),
                'DataType?': type('string').describe(
                  'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
                ),
                'FieldID?': type('string').describe(
                  'The identifier of the field; use this to identify which field is being referenced.  Set to SkipField if you do not wish to return the value of this field in the result.',
                ),
                'HorizontalAlignmentType?': type('string').describe(
                  'Horizontal alignment of target value area relative to the field anchor; Possible values are Left, Right',
                ),
                'Ignore?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Optional - Ignore any result items that contain a partial or complete match with these text strings',
                  ),
                'LeftAnchor?': type('string').describe(
                  'Optional - the left-hand anchor of the field',
                ),
                'MinimumCharacterCount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    'Optional - the target number of digits in the field; useful for fixed-length fields',
                  ),
                'Options?': type('string').describe(
                  'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
                ),
                'TargetDigitCount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    'Optional - the target number of digits in the field; useful for fixed-length fields',
                  ),
                'TargetFieldHeight_Relative?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    'Optional - scale factor for target field height - relative to height of field title',
                  ),
                'TargetFieldHorizontalAdjustment?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Optional - horizontal adjestment in relative width of the field'),
                'TargetFieldVerticalAdjustment?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Optional - vertical adjestment in relative height of the field'),
                'TargetFieldWidth_Relative?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    'Optional - scale factor for target field width - relative to width of field title; a value of 1.0 indicates the target value area has the same width as the field value as occurring in the image; a value of 2.0 would indicate that the target value area has 2 times the width of the field value as occurring in the image.',
                  ),
                'TopAnchor?': type('string').describe('Optional - the top anchor of the field'),
                'VerticalAlignmentType?': type('string').describe(
                  'Vertical alignment of target value area relative to the field anchor; Possible values are VCenter, Top, Bottom',
                ),
              }).describe('Definition of a form field for OCR data extraction from images'),
            ).array(),
          )
          .describe('Field definitions in the template; a field is comprised of a key/value pair'),
        'TableDefinitions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ColumnDefinitions?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'AllowNumericDigits?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                          ),
                        'AnchorMode?': type('string').describe(
                          'Optional - the matching mode for the anchor.  Possible values are Complete (requires the entire anchor to match) and Partial (allows only part of the anchor to match).  Default is Partial.',
                        ),
                        'ColumnID?': type('string').describe(
                          'The identifier of the field; use this to identify which field is being referenced',
                        ),
                        'DataType?': type('string').describe(
                          'The data type of the field; possible values are INTEGER (Integer value), STRING (Arbitrary string value, spaces are permitted), DATE (Date in a structured format), DECIMAL (Decimal number), ALPHANUMERIC (Continuous alphanumeric string with no spaces), STRINGNOWHITESPACE (A string that contains no whitespace characters), SERIALNUMBER (A serial-number style string that contains letters and numbers, and certain symbols; must contain at least one number), ALPHAONLY (Alphabet characters only, no numbers or symbols or whitespace)',
                        ),
                        'MinimumCharacterCount?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                          .describe(
                            'Optional - the target number of digits in the field; useful for fixed-length fields',
                          ),
                        'TopAnchor?': type('string').describe(
                          'Optional - the top anchor of the column heading',
                        ),
                      }).describe(
                        'Definition of a column within a table for OCR data extraction from images',
                      ),
                    ).array(),
                  )
                  .describe('Definition of the columns in the table'),
                'TableID?': type('string').describe('Optional; the ID of the table'),
                'TargetRowHeight_Relative?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    'Optional - scale factor for target row height - relative to height of column header',
                  ),
                'TargetTableHeight_Relative?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe(
                    'Optional - scale factor for target table height - relative to maximum height of headers of columns',
                  ),
              }).describe('Definition of a form table for OCR data extraction from images'),
            ).array(),
          )
          .describe(
            'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
          ),
      }).describe(
        'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
      ),
      'recognitionmode?': 'string',
      'preprocessing?': 'string',
      'diagnostics?': 'string',
      'language?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': FormRecognitionResultSchema['~standard'] },
})

export const postOcrPhotoRecognizeFormAdvancedHandler = defineHandler({
  header: {
    '~standard': type({
      'bucketid?': 'string',
      'bucketsecretkey?': 'string',
      'recognitionmode?': 'string',
      'preprocessing?': 'string',
      'diagnostics?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': FormRecognitionResultSchema['~standard'] },
})

export const postOcrPhotoRecognizeReceiptHandler = defineHandler({
  header: {
    '~standard': type({
      'recognitionmode?': 'string',
      'language?': 'string',
      'preprocessing?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': ReceiptRecognitionResultSchema['~standard'] },
})

export const postOcrPhotoToWordsWithLocationHandler = defineHandler({
  header: {
    '~standard': type({
      'recognitionmode?': 'string',
      'language?': 'string',
      'preprocessing?': 'string',
      'diagnostics?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': PhotoToWordsWithLocationResultSchema['~standard'] },
})

export const postOcrPhotoToTextHandler = defineHandler({
  header: {
    '~standard': type({ 'recognitionmode?': 'string', 'language?': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImageToTextResponseSchema['~standard'] },
})

export const postOcrPreprocessingImageBinarizeHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postOcrPreprocessingImageBinarizeAdvancedHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postOcrPreprocessingImageGetPageAngleHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetPageAngleResultSchema['~standard'] },
})

export const postOcrPreprocessingImageUnrotateHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postOcrPreprocessingImageUnrotateAdvancedHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postOcrPreprocessingImageUnskewHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postOcrReceiptsPhotoToCsvHandler = defineHandler({
  form: {
    '~standard': type({
      imageFile: type('File').describe(
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})
