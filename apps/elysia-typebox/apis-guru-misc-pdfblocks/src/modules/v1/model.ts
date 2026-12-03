import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  addPasswordV1Body: t.Form({
    encryption_algorithm: t.Optional(
      t.UnionEnum(['AES-128', 'AES-256'], {
        example: 'AES-128',
        description: 'The algorithm used to encrypt the PDF document.',
        default: 'AES-128',
      }),
    ),
    file: t.File({ description: 'The input PDF document' }),
    password: t.String({
      pattern: '^[\\x20-\\x7e]{4,32}$',
      minLength: 4,
      maxLength: 32,
      example: 'pa$$word',
      description: 'The password required to open the file.',
    }),
  }),
  addRestrictionsV1Body: t.Form({
    allow_accessibility: t.Optional(
      t.BooleanString({
        description:
          "If false, accessibility programs can't read the text or images of the document.",
        default: true,
      }),
    ),
    allow_assemble_document: t.Optional(
      t.BooleanString({
        description: "If false, the user can't assemble or manipulate the document.",
        default: true,
      }),
    ),
    allow_change_content: t.Optional(
      t.BooleanString({
        description: "If false, the user can't change the content of the document.",
        default: true,
      }),
    ),
    allow_comment_and_fill_form: t.Optional(
      t.BooleanString({
        description:
          "If false, the user can't add, edit or modify annotations or fill form fields.",
        default: true,
      }),
    ),
    allow_copy_content: t.Optional(
      t.BooleanString({
        description: "If false, the user can't copy text and images to the clipboard.",
        default: true,
      }),
    ),
    allow_fill_form: t.Optional(
      t.BooleanString({
        description: "If false, the user can't fill forms fields.",
        default: true,
      }),
    ),
    allow_print: t.Optional(
      t.BooleanString({
        description: "If false, the user can't print the document.",
        default: true,
      }),
    ),
    allow_print_high_resolution: t.Optional(
      t.BooleanString({
        description: "If false, the user can't print the document in high resolution.",
        default: true,
      }),
    ),
    encryption_algorithm: t.Optional(
      t.UnionEnum(['AES-128', 'AES-256'], {
        example: 'AES-128',
        description: 'The algorithm used to encrypt the PDF document.',
        default: 'AES-128',
      }),
    ),
    file: t.File({ description: 'The input PDF document' }),
    owner_password: t.String({
      pattern: '^[\\x20-\\x7e]{4,32}$',
      minLength: 4,
      maxLength: 32,
      example: 'pa$$word',
      description: 'The password required to open and change permissions of the PDF document.',
    }),
    user_password: t.Optional(
      t.String({
        pattern: '^[\\x20-\\x7e]{4,32}$',
        minLength: 4,
        maxLength: 32,
        example: 'pa$$word',
        description:
          'The password required to open the PDF document. If the `user_password` is not set, the user will be able to open the document without a password.',
      }),
    ),
  }),
  addImageWatermarkV1Body: t.Form({
    file: t.File({ description: 'The input PDF document' }),
    image: t.File({
      description:
        'The image to add as a watermark. The format of the image can be either PNG or JPEG.',
    }),
    margin: t.Optional(
      t.Numeric({
        format: 'float',
        minimum: 0,
        example: 1,
        description: 'The distance in inches from the border of the page to the image watermark.',
        default: 1,
      }),
    ),
    transparency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 100,
        example: 50,
        description:
          'The transparency level for the image watermark from 0 (opaque) to 100 (transparent).',
        default: 50,
      }),
    ),
  }),
  addTextWatermarkV1Body: t.Form({
    color: t.Optional(
      t.UnionEnum(['Red', 'Blue', 'Gray', 'Black'], {
        example: 'Gray',
        description: 'The color of the text watermark.',
        default: 'Gray',
      }),
    ),
    file: t.File({ description: 'The input PDF document' }),
    line_1: t.String({
      maxLength: 32,
      example: 'Jane Doe',
      description: 'The first line of text of the watermark.',
    }),
    line_2: t.Optional(
      t.String({
        maxLength: 32,
        example: 'ACME, Inc',
        description: 'The second line of text of the watermark.',
      }),
    ),
    line_3: t.Optional(
      t.String({
        maxLength: 32,
        example: 'Confidential',
        description: 'The third line of text of the watermark.',
      }),
    ),
    margin: t.Optional(
      t.Numeric({
        format: 'float',
        minimum: 0,
        example: 1,
        description: 'The distance in inches from the border of the page to the text watermark.',
        default: 1,
      }),
    ),
    template: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1001,
        maximum: 66537,
        example: 1001,
        description:
          'The [id of the text watermark template](https://www.pdfblocks.com/docs/api/v1/text-watermark-templates.pdf).',
        default: 1001,
      }),
    ),
    transparency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 100,
        example: 75,
        description:
          'The transparency level for the text watermark from 0 (opaque) to 100 (transparent).',
        default: 75,
      }),
    ),
  }),
  extractPagesV1Body: t.Form({
    file: t.File({ description: 'The input PDF document' }),
    first_page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The first page of the range to extract. If empty, it defaults to the first page of the PDF document.',
      }),
    ),
    last_page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The last page of the range to extract. If empty, it defaults to the last page of the PDF document.',
      }),
    ),
  }),
  mergeDocumentsV1Body: t.Form({
    file: t.Optional(
      t.Files({
        description:
          'The array of PDF documents. PDF documents will be merged in the same order they are inserted into this array.',
      }),
    ),
  }),
  removePagesV1Body: t.Form({
    file: t.File({ description: 'The input PDF document' }),
    first_page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The first page of the range to remove from the PDF document. If empty, it defaults to the first page of the document.',
      }),
    ),
    last_page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The last page of the range to remove from the PDF document. If empty, it defaults to the last page of the document.',
      }),
    ),
  }),
  removePasswordV1Body: t.Form({
    file: t.File({ description: 'The input PDF document' }),
    password: t.String({
      maxLength: 256,
      example: 'pa$$word',
      description: 'The password required to open the file.',
    }),
  }),
  removeRestrictionsV1Body: t.Form({ file: t.File({ description: 'The input PDF document' }) }),
  removeSignaturesV1Body: t.Form({ file: t.File({ description: 'The input PDF document' }) }),
  reversePagesV1Body: t.Form({ file: t.File({ description: 'The input PDF document' }) }),
  rotatePagesV1Body: t.Form({
    angle: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('90'),
            t.Literal('180'),
            t.Literal('270'),
            t.Literal('-90'),
            t.Literal('-180'),
            t.Literal('-270'),
          ]),
          t.UnionEnum([0, 90, 180, 270, -90, -180, -270], {
            example: 90,
            description:
              'The angle of rotation of the pages. Positive angles rotate the pages clockwise. Negative angles rotate the pages counter-clockwise.',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 0 | 90 | 180 | 270 | -90 | -180 | -270 =>
        typeof v === 'string' ? JSON.parse(v) : v,
      )
      .Encode((v) => v),
    file: t.File({ description: 'The input PDF document' }),
    first_page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The first page of the range to rotate in the PDF document. If empty, it defaults to the first page of the document.',
      }),
    ),
    last_page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The last page of the range to rotate in the PDF document. If empty, it defaults to the last page of the document.',
      }),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
