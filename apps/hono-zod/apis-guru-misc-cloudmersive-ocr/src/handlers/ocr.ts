import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocrHandler = new Hono()
  .post(
    '/ocr/image/to/lines-with-location',
    sValidator(
      'header',
      z.object({ language: z.string().exactOptional(), preprocessing: z.string().exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/to/words-with-location',
    sValidator(
      'header',
      z.object({ language: z.string().exactOptional(), preprocessing: z.string().exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/image/toText',
    sValidator(
      'header',
      z.object({
        recognitionmode: z.string().exactOptional(),
        language: z.string().exactOptional(),
        preprocessing: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/lines-with-location',
    sValidator(
      'header',
      z.object({ language: z.string().exactOptional(), preprocessing: z.string().exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({ imageFile: z.file().meta({ description: 'PDF file to perform OCR on.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/to/words-with-location',
    sValidator(
      'header',
      z.object({ language: z.string().exactOptional(), preprocessing: z.string().exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({ imageFile: z.file().meta({ description: 'PDF file to perform OCR on.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/pdf/toText',
    sValidator(
      'header',
      z.object({
        recognitionmode: z.string().exactOptional(),
        language: z.string().exactOptional(),
        preprocessing: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({ imageFile: z.file().meta({ description: 'PDF file to perform OCR on.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/business-card',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form',
    sValidator(
      'header',
      z.object({
        formtemplatedefinition: z
          .object({
            FieldDefinitions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .object({
                      AllowNumericDigits: z
                        .stringbool()
                        .meta({
                          description:
                            'Optional - set to false to block values that contain numeric digits, set to true to allow numeric digits',
                        })
                        .exactOptional(),
                      AlternateAnchor: z
                        .string()
                        .meta({
                          description: 'Optional - alterate match text for the specified anchor',
                        })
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
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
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
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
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
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
                        .meta({
                          description:
                            'Optional - the target number of digits in the field; useful for fixed-length fields',
                        })
                        .exactOptional(),
                      TargetFieldHeight_Relative: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .meta({
                          description:
                            'Optional - scale factor for target field height - relative to height of field title',
                        })
                        .exactOptional(),
                      TargetFieldHorizontalAdjustment: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .meta({
                          description:
                            'Optional - horizontal adjestment in relative width of the field',
                        })
                        .exactOptional(),
                      TargetFieldVerticalAdjustment: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .meta({
                          description:
                            'Optional - vertical adjestment in relative height of the field',
                        })
                        .exactOptional(),
                      TargetFieldWidth_Relative: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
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
                    .meta({
                      description: 'Definition of a form field for OCR data extraction from images',
                    }),
                ),
              )
              .meta({
                description:
                  'Field definitions in the template; a field is comprised of a key/value pair',
              })
              .exactOptional(),
            TableDefinitions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .object({
                      ColumnDefinitions: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                AllowNumericDigits: z
                                  .stringbool()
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
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.int32(),
                                  )
                                  .meta({
                                    description:
                                      'Optional - the target number of digits in the field; useful for fixed-length fields',
                                  })
                                  .exactOptional(),
                                TopAnchor: z
                                  .string()
                                  .meta({
                                    description: 'Optional - the top anchor of the column heading',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Definition of a column within a table for OCR data extraction from images',
                              }),
                          ),
                        )
                        .meta({ description: 'Definition of the columns in the table' })
                        .exactOptional(),
                      TableID: z
                        .string()
                        .meta({ description: 'Optional; the ID of the table' })
                        .exactOptional(),
                      TargetRowHeight_Relative: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .meta({
                          description:
                            'Optional - scale factor for target row height - relative to height of column header',
                        })
                        .exactOptional(),
                      TargetTableHeight_Relative: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .meta({
                          description:
                            'Optional - scale factor for target table height - relative to maximum height of headers of columns',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Definition of a form table for OCR data extraction from images',
                    }),
                ),
              )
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
          .exactOptional(),
        recognitionmode: z.string().exactOptional(),
        preprocessing: z.string().exactOptional(),
        diagnostics: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/form/advanced',
    sValidator(
      'header',
      z.object({
        bucketid: z.string().exactOptional(),
        bucketsecretkey: z.string().exactOptional(),
        recognitionmode: z.string().exactOptional(),
        preprocessing: z.string().exactOptional(),
        diagnostics: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/recognize/receipt',
    sValidator(
      'header',
      z.object({
        recognitionmode: z.string().exactOptional(),
        language: z.string().exactOptional(),
        preprocessing: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/to/words-with-location',
    sValidator(
      'header',
      z.object({
        recognitionmode: z.string().exactOptional(),
        language: z.string().exactOptional(),
        preprocessing: z.string().exactOptional(),
        diagnostics: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/photo/toText',
    sValidator(
      'header',
      z.object({
        recognitionmode: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/binarize/advanced',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/get-page-angle',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unrotate/advanced',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/preprocessing/image/unskew',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocr/receipts/photo/to/csv',
    sValidator(
      'form',
      z.object({
        imageFile: z
          .file()
          .meta({
            description:
              'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
