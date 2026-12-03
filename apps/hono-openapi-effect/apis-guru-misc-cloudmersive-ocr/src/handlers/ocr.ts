import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BusinessCardRecognitionResultSchema,
  FormRecognitionResultSchema,
  GetPageAngleResultSchema,
  ImageToLinesWithLocationResultSchema,
  ImageToTextResponseSchema,
  ImageToWordsWithLocationResultSchema,
  PdfToLinesWithLocationResultSchema,
  PdfToTextResponseSchema,
  PdfToWordsWithLocationResultSchema,
  PhotoToWordsWithLocationResultSchema,
  ReceiptRecognitionResultSchema,
} from '../components'

export const ocrHandler = new Hono()
  .post(
    '/ocr/image/to/lines-with-location',
    describeRoute({
      description:
        'Converts an uploaded image in common formats such as JPEG, PNG into lines/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_ImageLinesWithLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert a scanned image into words with location',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/to/words-with-location',
    describeRoute({
      description:
        'Converts an uploaded image in common formats such as JPEG, PNG into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_ImageWordsWithLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert a scanned image into words with location',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/toText',
    describeRoute({
      description:
        'Converts an uploaded image in common formats such as JPEG, PNG into text via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert a scanned image into text',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/lines-with-location',
    describeRoute({
      description:
        'Converts a PDF into lines/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.',
      operationId: 'PdfOcr_PdfToLinesWithLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert a PDF into text lines with location',
      tags: ['PdfOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description: 'PDF file to perform OCR on.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/words-with-location',
    describeRoute({
      description:
        'Converts a PDF into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.',
      operationId: 'PdfOcr_PdfToWordsWithLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert a PDF into words with location',
      tags: ['PdfOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description: 'PDF file to perform OCR on.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/toText',
    describeRoute({
      operationId: 'PdfOcr_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToTextResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PdfToTextResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(PdfToTextResponseSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PdfToTextResponseSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Converts an uploaded PDF file into text via Optical Character Recognition.',
      tags: ['PdfOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description: 'PDF file to perform OCR on.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/business-card',
    describeRoute({
      description:
        'Analyzes a photograph of a business card as input, and outputs key business information such as the name of the person, name of the business, the address of the business, the phone number, the email address and more.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeBusinessCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Recognize a photo of a business card, extract key business information',
      tags: ['ImageOcr'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form',
    describeRoute({
      description:
        'Analyzes a photograph of a form as input, and outputs key business fields and information.  Customzie data to be extracted by defining fields for the form.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeForm',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Recognize a photo of a form, extract key fields and business information',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
                        description:
                          'Definition of a form field for OCR data extraction from images',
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
                                      description:
                                        'Optional - the top anchor of the column heading',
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
                        description:
                          'Definition of a form table for OCR data extraction from images',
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
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form/advanced',
    describeRoute({
      description:
        'Analyzes a photograph of a form as input, and outputs key business fields and information.  Customzie data to be extracted by defining fields for the form.  Uses template definitions stored in Cloudmersive Configuration; to configure stored templates in a configuration bucket, log into Cloudmersive Management Portal and navigate to Settings &gt; API Configuration &gt; Create Bucket.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeFormAdvanced',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FormRecognitionResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Recognize a photo of a form, extract key fields using stored templates',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketid: Schema.optionalKey(Schema.String),
          bucketsecretkey: Schema.optionalKey(Schema.String),
          recognitionmode: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
          diagnostics: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/receipt',
    describeRoute({
      description:
        'Analyzes a photograph of a receipt as input, and outputs key business information such as the name of the business, the address of the business, the phone number of the business, the total of the receipt, the date of the receipt, and more.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeReceipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptRecognitionResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptRecognitionResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptRecognitionResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Recognize a photo of a receipt, extract key business information',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/to/words-with-location',
    describeRoute({
      description:
        'Converts a photo of a document or receipt in common formats such as JPEG, PNG into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on photographs of documents.  If you want to OCR scanned documents (e.g. taken with a scanner), be sure to use the image/toText API instead, as it is designed for that use case.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoWordsWithLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert a photo of a document or receipt into words with location',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
          diagnostics: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/toText',
    describeRoute({
      description:
        'Converts an uploaded photo of a document in common formats such as JPEG, PNG into text via Optical Character Recognition.  This API is intended to be run on photos of documents, e.g. taken with a smartphone and supports cases where other content, such as a desk, are in the frame and the camera is crooked.  If you want to OCR a scanned image, use the image/toText API call instead as it is designed for scanned images.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoToText',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ImageToTextResponseSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert a photo of a document into text',
      tags: ['ImageOcr'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize',
    describeRoute({
      description:
        'Perform an adaptive binarization algorithm on the input image to prepare it for further OCR operations.',
      operationId: 'Preprocessing_Binarize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert an image of text into a binarized (light and dark) view',
      tags: ['Preprocessing'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize/advanced',
    describeRoute({
      description:
        'Perform an advanced adaptive, Deep Learning-based binarization algorithm on the input image to prepare it for further OCR operations.  Provides enhanced accuracy than adaptive binarization.  Image will be upsampled to 300 DPI if it has a DPI below 300.',
      operationId: 'Preprocessing_BinarizeAdvanced',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Convert an image of text into a binary (light and dark) view with ML',
      tags: ['Preprocessing'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/get-page-angle',
    describeRoute({
      description:
        'Analyzes a photo or image of a document and identifies the rotation angle of the page.',
      operationId: 'Preprocessing_GetPageAngle',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPageAngleResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetPageAngleResultSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(GetPageAngleResultSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(GetPageAngleResultSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Get the angle of the page / document / receipt',
      tags: ['Preprocessing'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate',
    describeRoute({
      description:
        'Detect and unrotate an image of a document (e.g. that was scanned at an angle).  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
      operationId: 'Preprocessing_Unrotate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Detect and unrotate a document image',
      tags: ['Preprocessing'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate/advanced',
    describeRoute({
      description:
        'Detect and unrotate an image of a document (e.g. that was scanned at an angle) using deep learning.  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
      operationId: 'Preprocessing_UnrotateAdvanced',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Detect and unrotate a document image (advanced)',
      tags: ['Preprocessing'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unskew',
    describeRoute({
      description:
        'Detect and unskew a photo of a document (e.g. taken on a cell phone) into a perfectly square image.  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
      operationId: 'Preprocessing_Unskew',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary: 'Detect and unskew a photo of a document',
      tags: ['Preprocessing'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/receipts/photo/to/csv',
    describeRoute({
      deprecated: true,
      description:
        'Leverage Deep Learning to automatically turn a photo of a receipt into a CSV file containing the structured information from the receipt.',
      operationId: 'Receipts_PhotoToCSV',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'OK',
        },
      },
      security: [{ Apikey: [] }],
      summary:
        'Convert a photo of a receipt into a CSV file containing structured information from the receipt',
      tags: ['Receipts'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageFile: Schema.instanceOf(File).annotate({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
