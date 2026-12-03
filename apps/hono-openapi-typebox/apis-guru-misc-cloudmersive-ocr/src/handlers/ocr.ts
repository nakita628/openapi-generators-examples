import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ImageToLinesWithLocationResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
              schema: resolver(toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ImageToWordsWithLocationResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          recognitionmode: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
              schema: resolver(toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PdfToLinesWithLocationResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ imageFile: Type.String({ description: 'PDF file to perform OCR on.' }) }),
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
              schema: resolver(toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PdfToWordsWithLocationResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ imageFile: Type.String({ description: 'PDF file to perform OCR on.' }) }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PdfToTextResponseSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(PdfToTextResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PdfToTextResponseSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(PdfToTextResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          recognitionmode: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ imageFile: Type.String({ description: 'PDF file to perform OCR on.' }) }),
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
              schema: resolver(toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BusinessCardRecognitionResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
              schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          formtemplatedefinition: Type.Optional(
            Type.Object(
              {
                FieldDefinitions: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        AllowNumericDigits: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                        AlternateAnchor: Type.Optional(
                          Type.String({
                            description: 'Optional - alterate match text for the specified anchor',
                          }),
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
                          Type.String({
                            description: 'Optional - the left-hand anchor of the field',
                          }),
                        ),
                        MinimumCharacterCount: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        Options: Type.Optional(
                          Type.String({
                            description:
                              'Optional - additional options that can be set for this field definition, separated by commas.  Possible values are AllowMultiMatch (allow the same anchor to be matched to multiple fields)',
                          }),
                        ),
                        TargetDigitCount: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        TargetFieldHeight_Relative: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        TargetFieldHorizontalAdjustment: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        TargetFieldVerticalAdjustment: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        TargetFieldWidth_Relative: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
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
                        description:
                          'Definition of a form field for OCR data extraction from images',
                      },
                    ),
                    {
                      description:
                        'Field definitions in the template; a field is comprised of a key/value pair',
                    },
                  ),
                ),
                TableDefinitions: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        ColumnDefinitions: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                AllowNumericDigits: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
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
                                  Codec(
                                    Type.Refine(
                                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                      (value) => Number.isSafeInteger(Number(value)),
                                      () => 'must be a safe integer',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                ),
                                TopAnchor: Type.Optional(
                                  Type.String({
                                    description: 'Optional - the top anchor of the column heading',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Definition of a column within a table for OCR data extraction from images',
                              },
                            ),
                            { description: 'Definition of the columns in the table' },
                          ),
                        ),
                        TableID: Type.Optional(
                          Type.String({ description: 'Optional; the ID of the table' }),
                        ),
                        TargetRowHeight_Relative: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        TargetTableHeight_Relative: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      {
                        description:
                          'Definition of a form table for OCR data extraction from images',
                      },
                    ),
                    {
                      description:
                        'Table definitions in the template; a table is comprised of columns and rows and exists in a 2-dimensional layout; a common example of a table would be an invoice',
                    },
                  ),
                ),
              },
              {
                description:
                  'Definition of a form template; use a form template definition to recognize the fields in a form with Cloudmersive OCR',
              },
            ),
          ),
          recognitionmode: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
          diagnostics: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
              schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FormRecognitionResultSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          bucketid: Type.Optional(Type.String()),
          bucketsecretkey: Type.Optional(Type.String()),
          recognitionmode: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
          diagnostics: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
              schema: resolver(toStandardSchemaV1(ReceiptRecognitionResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ReceiptRecognitionResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ReceiptRecognitionResultSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ReceiptRecognitionResultSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          recognitionmode: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
              schema: resolver(toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PhotoToWordsWithLocationResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          recognitionmode: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          preprocessing: Type.Optional(Type.String()),
          diagnostics: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ImageToTextResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          recognitionmode: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetPageAngleResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(GetPageAngleResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GetPageAngleResultSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(GetPageAngleResultSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
      toStandardSchemaV1(
        Type.Object({
          imageFile: Type.String({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
