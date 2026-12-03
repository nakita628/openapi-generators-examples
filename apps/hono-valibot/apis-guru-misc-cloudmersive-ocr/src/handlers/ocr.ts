import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ocrHandler = new Hono()
  .post(
    '/ocr/image/to/lines-with-location',
    sValidator('header', v.partial(v.object({ language: v.string(), preprocessing: v.string() }))),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/to/words-with-location',
    sValidator('header', v.partial(v.object({ language: v.string(), preprocessing: v.string() }))),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/toText',
    sValidator(
      'header',
      v.partial(
        v.object({ recognitionmode: v.string(), language: v.string(), preprocessing: v.string() }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/lines-with-location',
    sValidator('header', v.partial(v.object({ language: v.string(), preprocessing: v.string() }))),
    sValidator(
      'form',
      v.object({ imageFile: v.pipe(v.file(), v.description('PDF file to perform OCR on.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/words-with-location',
    sValidator('header', v.partial(v.object({ language: v.string(), preprocessing: v.string() }))),
    sValidator(
      'form',
      v.object({ imageFile: v.pipe(v.file(), v.description('PDF file to perform OCR on.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/toText',
    sValidator(
      'header',
      v.partial(
        v.object({ recognitionmode: v.string(), language: v.string(), preprocessing: v.string() }),
      ),
    ),
    sValidator(
      'form',
      v.object({ imageFile: v.pipe(v.file(), v.description('PDF file to perform OCR on.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/business-card',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form',
    sValidator(
      'header',
      v.partial(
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
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                              ),
                            ),
                            AlternateAnchor: v.pipe(
                              v.string(),
                              v.description(
                                'Optional - alterate match text for the specified anchor',
                              ),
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
                        v.description(
                          'Definition of a form field for OCR data extraction from images',
                        ),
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
                            TableID: v.pipe(
                              v.string(),
                              v.description('Optional; the ID of the table'),
                            ),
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
                        v.description(
                          'Definition of a form table for OCR data extraction from images',
                        ),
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
    ),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form/advanced',
    sValidator(
      'header',
      v.partial(
        v.object({
          bucketid: v.string(),
          bucketsecretkey: v.string(),
          recognitionmode: v.string(),
          preprocessing: v.string(),
          diagnostics: v.string(),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/receipt',
    sValidator(
      'header',
      v.partial(
        v.object({ recognitionmode: v.string(), language: v.string(), preprocessing: v.string() }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/to/words-with-location',
    sValidator(
      'header',
      v.partial(
        v.object({
          recognitionmode: v.string(),
          language: v.string(),
          preprocessing: v.string(),
          diagnostics: v.string(),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/toText',
    sValidator(
      'header',
      v.partial(v.object({ recognitionmode: v.string(), language: v.string() })),
    ),
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize/advanced',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/get-page-angle',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate/advanced',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unskew',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/receipts/photo/to/csv',
    sValidator(
      'form',
      v.object({
        imageFile: v.pipe(
          v.file(),
          v.description(
            'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
