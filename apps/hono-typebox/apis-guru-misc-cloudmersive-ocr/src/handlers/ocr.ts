import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ocrHandler = new Hono()
  .post(
    '/ocr/image/to/lines-with-location',
    tbValidator(
      'header',
      Type.Object({
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/to/words-with-location',
    tbValidator(
      'header',
      Type.Object({
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/toText',
    tbValidator(
      'header',
      Type.Object({
        recognitionmode: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/lines-with-location',
    tbValidator(
      'header',
      Type.Object({
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ imageFile: Type.String({ description: 'PDF file to perform OCR on.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/words-with-location',
    tbValidator(
      'header',
      Type.Object({
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ imageFile: Type.String({ description: 'PDF file to perform OCR on.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/toText',
    tbValidator(
      'header',
      Type.Object({
        recognitionmode: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ imageFile: Type.String({ description: 'PDF file to perform OCR on.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/business-card',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form',
    tbValidator(
      'header',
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
                      description: 'Definition of a form field for OCR data extraction from images',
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
                      description: 'Definition of a form table for OCR data extraction from images',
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
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form/advanced',
    tbValidator(
      'header',
      Type.Object({
        bucketid: Type.Optional(Type.String()),
        bucketsecretkey: Type.Optional(Type.String()),
        recognitionmode: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
        diagnostics: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/receipt',
    tbValidator(
      'header',
      Type.Object({
        recognitionmode: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/to/words-with-location',
    tbValidator(
      'header',
      Type.Object({
        recognitionmode: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        preprocessing: Type.Optional(Type.String()),
        diagnostics: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/toText',
    tbValidator(
      'header',
      Type.Object({
        recognitionmode: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize/advanced',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/get-page-angle',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate/advanced',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unskew',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/receipts/photo/to/csv',
    tbValidator(
      'form',
      Type.Object({
        imageFile: Type.String({
          description:
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
