import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const ocrHandler = new Hono()
  .post(
    '/ocr/image/to/lines-with-location',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          preprocessing: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recognitionmode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
