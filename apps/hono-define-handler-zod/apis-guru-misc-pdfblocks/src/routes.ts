import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeySecurityScheme = {
  description:
    'Find your API key in [your dashboard](https://dashboard.pdfblocks.com/users/sign_in), or [get a free API key](https://www.pdfblocks.com/try-free).',
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
}

export const ErrorResponse = {
  content: {
    'application/problem+json': {
      example: {
        errors: { file: ['Could not parse the PDF document. The file may be invalid or corrupt.'] },
        status: 400,
        title: 'One or more validation errors occurred.',
        type: 'https://www.pdfblocks.com/docs/api/v1/error/400',
      },
      schema: z.object({
        errors: z.object({}).exactOptional(),
        status: z.int().exactOptional(),
        title: z.string().exactOptional(),
        type: z.url().exactOptional(),
      }),
    },
  },
  description: 'Error',
}
export const SuccessResponse = {
  content: {
    'application/pdf': { schema: z.file().meta({ description: 'The output PDF document' }) },
  },
  description: 'The document was processed succesfully.',
}

export const postV1AddPasswordHandler = defineHandler({
  form: z.object({
    encryption_algorithm: z
      .enum(['AES-128', 'AES-256'])
      .default('AES-128')
      .meta({
        description: 'The algorithm used to encrypt the PDF document.',
        examples: ['AES-128'],
      })
      .exactOptional(),
    file: z.file().meta({ description: 'The input PDF document' }),
    password: z
      .string()
      .regex(/^[\x20-\x7e]{4,32}$/)
      .min(4)
      .max(32)
      .meta({ description: 'The password required to open the file.', examples: ['pa$$word'] }),
  }),
})

export const postV1AddRestrictionsHandler = defineHandler({
  form: z.object({
    allow_accessibility: z
      .stringbool()
      .default(true)
      .meta({
        description:
          "If false, accessibility programs can't read the text or images of the document.",
      })
      .exactOptional(),
    allow_assemble_document: z
      .stringbool()
      .default(true)
      .meta({ description: "If false, the user can't assemble or manipulate the document." })
      .exactOptional(),
    allow_change_content: z
      .stringbool()
      .default(true)
      .meta({ description: "If false, the user can't change the content of the document." })
      .exactOptional(),
    allow_comment_and_fill_form: z
      .stringbool()
      .default(true)
      .meta({
        description:
          "If false, the user can't add, edit or modify annotations or fill form fields.",
      })
      .exactOptional(),
    allow_copy_content: z
      .stringbool()
      .default(true)
      .meta({ description: "If false, the user can't copy text and images to the clipboard." })
      .exactOptional(),
    allow_fill_form: z
      .stringbool()
      .default(true)
      .meta({ description: "If false, the user can't fill forms fields." })
      .exactOptional(),
    allow_print: z
      .stringbool()
      .default(true)
      .meta({ description: "If false, the user can't print the document." })
      .exactOptional(),
    allow_print_high_resolution: z
      .stringbool()
      .default(true)
      .meta({ description: "If false, the user can't print the document in high resolution." })
      .exactOptional(),
    encryption_algorithm: z
      .enum(['AES-128', 'AES-256'])
      .default('AES-128')
      .meta({
        description: 'The algorithm used to encrypt the PDF document.',
        examples: ['AES-128'],
      })
      .exactOptional(),
    file: z.file().meta({ description: 'The input PDF document' }),
    owner_password: z
      .string()
      .regex(/^[\x20-\x7e]{4,32}$/)
      .min(4)
      .max(32)
      .meta({
        description: 'The password required to open and change permissions of the PDF document.',
        examples: ['pa$$word'],
      }),
    user_password: z
      .string()
      .regex(/^[\x20-\x7e]{4,32}$/)
      .min(4)
      .max(32)
      .meta({
        description:
          'The password required to open the PDF document. If the `user_password` is not set, the user will be able to open the document without a password.',
        examples: ['pa$$word'],
      })
      .exactOptional(),
  }),
})

export const postV1AddWatermarkImageHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'The input PDF document' }),
    image: z
      .file()
      .meta({
        description:
          'The image to add as a watermark. The format of the image can be either PNG or JPEG.',
      }),
    margin: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(0),
      )
      .default(1)
      .meta({
        description: 'The distance in inches from the border of the page to the image watermark.',
        examples: [1],
      })
      .exactOptional(),
    transparency: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .default(50)
      .meta({
        description:
          'The transparency level for the image watermark from 0 (opaque) to 100 (transparent).',
        examples: [50],
      })
      .exactOptional(),
  }),
})

export const postV1AddWatermarkTextHandler = defineHandler({
  form: z.object({
    color: z
      .enum(['Red', 'Blue', 'Gray', 'Black'])
      .default('Gray')
      .meta({ description: 'The color of the text watermark.', examples: ['Gray'] })
      .exactOptional(),
    file: z.file().meta({ description: 'The input PDF document' }),
    line_1: z
      .string()
      .max(32)
      .meta({ description: 'The first line of text of the watermark.', examples: ['Jane Doe'] }),
    line_2: z
      .string()
      .max(32)
      .meta({ description: 'The second line of text of the watermark.', examples: ['ACME, Inc'] })
      .exactOptional(),
    line_3: z
      .string()
      .max(32)
      .meta({ description: 'The third line of text of the watermark.', examples: ['Confidential'] })
      .exactOptional(),
    margin: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(0),
      )
      .default(1)
      .meta({
        description: 'The distance in inches from the border of the page to the text watermark.',
        examples: [1],
      })
      .exactOptional(),
    template: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1001).max(66537),
      )
      .default(1001)
      .meta({
        description:
          'The [id of the text watermark template](https://www.pdfblocks.com/docs/api/v1/text-watermark-templates.pdf).',
        examples: [1001],
      })
      .exactOptional(),
    transparency: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .default(75)
      .meta({
        description:
          'The transparency level for the text watermark from 0 (opaque) to 100 (transparent).',
        examples: [75],
      })
      .exactOptional(),
  }),
})

export const postV1ExtractPagesHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'The input PDF document' }),
    first_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({
        description:
          'The first page of the range to extract. If empty, it defaults to the first page of the PDF document.',
      })
      .exactOptional(),
    last_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({
        description:
          'The last page of the range to extract. If empty, it defaults to the last page of the PDF document.',
      })
      .exactOptional(),
  }),
})

export const postV1MergeDocumentsHandler = defineHandler({
  form: z.object({
    file: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'An input PDF document.' })),
      )
      .meta({
        description:
          'The array of PDF documents. PDF documents will be merged in the same order they are inserted into this array.',
      })
      .exactOptional(),
  }),
})

export const postV1RemovePagesHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'The input PDF document' }),
    first_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({
        description:
          'The first page of the range to remove from the PDF document. If empty, it defaults to the first page of the document.',
      })
      .exactOptional(),
    last_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({
        description:
          'The last page of the range to remove from the PDF document. If empty, it defaults to the last page of the document.',
      })
      .exactOptional(),
  }),
})

export const postV1RemovePasswordHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'The input PDF document' }),
    password: z
      .string()
      .max(256)
      .meta({ description: 'The password required to open the file.', examples: ['pa$$word'] }),
  }),
})

export const postV1RemoveRestrictionsHandler = defineHandler({
  form: z.object({ file: z.file().meta({ description: 'The input PDF document' }) }),
})

export const postV1RemoveSignaturesHandler = defineHandler({
  form: z.object({ file: z.file().meta({ description: 'The input PDF document' }) }),
})

export const postV1ReversePagesHandler = defineHandler({
  form: z.object({ file: z.file().meta({ description: 'The input PDF document' }) }),
})

export const postV1RotatePagesHandler = defineHandler({
  form: z.object({
    angle: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(90),
          z.literal(180),
          z.literal(270),
          z.literal(-90),
          z.literal(-180),
          z.literal(-270),
        ]),
      )
      .meta({
        description:
          'The angle of rotation of the pages. Positive angles rotate the pages clockwise. Negative angles rotate the pages counter-clockwise.',
        examples: [90],
      }),
    file: z.file().meta({ description: 'The input PDF document' }),
    first_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({
        description:
          'The first page of the range to rotate in the PDF document. If empty, it defaults to the first page of the document.',
      })
      .exactOptional(),
    last_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({
        description:
          'The last page of the range to rotate in the PDF document. If empty, it defaults to the last page of the document.',
      })
      .exactOptional(),
  }),
})
