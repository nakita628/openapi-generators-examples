import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ocrHandler = new Hono()
  .post(
    '/ocr/image/to/lines-with-location',
    sValidator('header', type({ 'language?': 'string', 'preprocessing?': 'string' })),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/to/words-with-location',
    sValidator('header', type({ 'language?': 'string', 'preprocessing?': 'string' })),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/toText',
    sValidator(
      'header',
      type({ 'recognitionmode?': 'string', 'language?': 'string', 'preprocessing?': 'string' }),
    ),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/lines-with-location',
    sValidator('header', type({ 'language?': 'string', 'preprocessing?': 'string' })),
    sValidator('form', type({ imageFile: type('File').describe('PDF file to perform OCR on.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/words-with-location',
    sValidator('header', type({ 'language?': 'string', 'preprocessing?': 'string' })),
    sValidator('form', type({ imageFile: type('File').describe('PDF file to perform OCR on.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/toText',
    sValidator(
      'header',
      type({ 'recognitionmode?': 'string', 'language?': 'string', 'preprocessing?': 'string' }),
    ),
    sValidator('form', type({ imageFile: type('File').describe('PDF file to perform OCR on.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/business-card',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form',
    sValidator(
      'header',
      type({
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
            .describe(
              'Field definitions in the template; a field is comprised of a key/value pair',
            ),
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
      }),
    ),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form/advanced',
    sValidator(
      'header',
      type({
        'bucketid?': 'string',
        'bucketsecretkey?': 'string',
        'recognitionmode?': 'string',
        'preprocessing?': 'string',
        'diagnostics?': 'string',
      }),
    ),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/receipt',
    sValidator(
      'header',
      type({ 'recognitionmode?': 'string', 'language?': 'string', 'preprocessing?': 'string' }),
    ),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/to/words-with-location',
    sValidator(
      'header',
      type({
        'recognitionmode?': 'string',
        'language?': 'string',
        'preprocessing?': 'string',
        'diagnostics?': 'string',
      }),
    ),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/toText',
    sValidator('header', type({ 'recognitionmode?': 'string', 'language?': 'string' })),
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize/advanced',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/get-page-angle',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate/advanced',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unskew',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/receipts/photo/to/csv',
    sValidator(
      'form',
      type({
        imageFile: type('File').describe(
          'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
