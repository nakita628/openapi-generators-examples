import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorResponse, SuccessResponse } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/add_password',
    describeRoute({
      description:
        'Protect a PDF document with a password. Encrypt the PDF document to prevent unauthorized access.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/add-password',
      },
      operationId: 'addPasswordV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Add a password to a PDF',
    }),
    validator(
      'form',
      v.object({
        encryption_algorithm: v.pipe(
          v.optional(v.picklist(['AES-128', 'AES-256']), 'AES-128'),
          v.description('The algorithm used to encrypt the PDF document.'),
          v.metadata({ examples: ['AES-128'] }),
        ),
        file: v.pipe(v.file(), v.description('The input PDF document')),
        password: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\x20-\x7e]{4,32}$/),
            v.minCodePoints(4),
            v.maxCodePoints(32),
          ),
          v.description('The password required to open the file.'),
          v.metadata({ examples: ['pa$$word'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/add_restrictions',
    describeRoute({
      description: 'Add restrictions to prevent copying, printing, and modifying a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/add-restrictions',
      },
      operationId: 'addRestrictionsV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Add restrictions to a PDF',
    }),
    validator(
      'form',
      v.object({
        allow_accessibility: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            "If false, accessibility programs can't read the text or images of the document.",
          ),
        ),
        allow_assemble_document: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description("If false, the user can't assemble or manipulate the document."),
        ),
        allow_change_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description("If false, the user can't change the content of the document."),
        ),
        allow_comment_and_fill_form: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            "If false, the user can't add, edit or modify annotations or fill form fields.",
          ),
        ),
        allow_copy_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description("If false, the user can't copy text and images to the clipboard."),
        ),
        allow_fill_form: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description("If false, the user can't fill forms fields."),
        ),
        allow_print: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description("If false, the user can't print the document."),
        ),
        allow_print_high_resolution: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description("If false, the user can't print the document in high resolution."),
        ),
        encryption_algorithm: v.pipe(
          v.optional(v.picklist(['AES-128', 'AES-256']), 'AES-128'),
          v.description('The algorithm used to encrypt the PDF document.'),
          v.metadata({ examples: ['AES-128'] }),
        ),
        file: v.pipe(v.file(), v.description('The input PDF document')),
        owner_password: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\x20-\x7e]{4,32}$/),
            v.minCodePoints(4),
            v.maxCodePoints(32),
          ),
          v.description(
            'The password required to open and change permissions of the PDF document.',
          ),
          v.metadata({ examples: ['pa$$word'] }),
        ),
        user_password: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\x20-\x7e]{4,32}$/),
              v.minCodePoints(4),
              v.maxCodePoints(32),
            ),
            v.description(
              'The password required to open the PDF document. If the `user_password` is not set, the user will be able to open the document without a password.',
            ),
            v.metadata({ examples: ['pa$$word'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/add_watermark/image',
    describeRoute({
      description: 'Add an image watermark to each page of a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/add-watermark-image',
      },
      operationId: 'addImageWatermarkV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Add an image watermark to a PDF',
    }),
    validator(
      'form',
      v.object({
        file: v.pipe(v.file(), v.description('The input PDF document')),
        image: v.pipe(
          v.file(),
          v.description(
            'The image to add as a watermark. The format of the image can be either PNG or JPEG.',
          ),
        ),
        margin: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
            ),
            '1',
          ),
          v.description(
            'The distance in inches from the border of the page to the image watermark.',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        transparency: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description(
            'The transparency level for the image watermark from 0 (opaque) to 100 (transparent).',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/add_watermark/text',
    describeRoute({
      description:
        'Add a text watermark to each page of a PDF document. Choose from several watermark templates.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/add-watermark-text',
      },
      operationId: 'addTextWatermarkV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Add a text watermark to a PDF',
    }),
    validator(
      'form',
      v.object({
        color: v.pipe(
          v.optional(v.picklist(['Red', 'Blue', 'Gray', 'Black']), 'Gray'),
          v.description('The color of the text watermark.'),
          v.metadata({ examples: ['Gray'] }),
        ),
        file: v.pipe(v.file(), v.description('The input PDF document')),
        line_1: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('The first line of text of the watermark.'),
          v.metadata({ examples: ['Jane Doe'] }),
        ),
        line_2: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('The second line of text of the watermark.'),
            v.metadata({ examples: ['ACME, Inc'] }),
          ),
        ),
        line_3: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('The third line of text of the watermark.'),
            v.metadata({ examples: ['Confidential'] }),
          ),
        ),
        margin: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
            ),
            '1',
          ),
          v.description(
            'The distance in inches from the border of the page to the text watermark.',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        template: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1001, maximum: 66537 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1001),
              v.maxValue(66537),
            ),
            '1001',
          ),
          v.description(
            'The [id of the text watermark template](https://www.pdfblocks.com/docs/api/v1/text-watermark-templates.pdf).',
          ),
          v.metadata({ examples: [1001], default: 1001 }),
        ),
        transparency: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '75',
          ),
          v.description(
            'The transparency level for the text watermark from 0 (opaque) to 100 (transparent).',
          ),
          v.metadata({ examples: [75], default: 75 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/extract_pages',
    describeRoute({
      description: 'Extract one or more pages from a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/extract-pages',
      },
      operationId: 'extractPagesV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Extract pages from a PDF',
    }),
    validator(
      'form',
      v.object({
        file: v.pipe(v.file(), v.description('The input PDF document')),
        first_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The first page of the range to extract. If empty, it defaults to the first page of the PDF document.',
            ),
          ),
        ),
        last_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The last page of the range to extract. If empty, it defaults to the last page of the PDF document.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/merge_documents',
    describeRoute({
      description: 'Combine multiple PDF documents into a single PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/merge-documents',
      },
      operationId: 'mergeDocumentsV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Merge PDF documents',
    }),
    validator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.file(), v.description('An input PDF document.'))),
            ),
            v.description(
              'The array of PDF documents. PDF documents will be merged in the same order they are inserted into this array.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/remove_pages',
    describeRoute({
      description: 'Remove one or more pages from a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/remove-pages',
      },
      operationId: 'removePagesV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Remove pages from a PDF',
    }),
    validator(
      'form',
      v.object({
        file: v.pipe(v.file(), v.description('The input PDF document')),
        first_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The first page of the range to remove from the PDF document. If empty, it defaults to the first page of the document.',
            ),
          ),
        ),
        last_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The last page of the range to remove from the PDF document. If empty, it defaults to the last page of the document.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/remove_password',
    describeRoute({
      description:
        'Remove the password from an encrypted PDF document. The PDF document will no longer require a password to open.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/remove-password',
      },
      operationId: 'removePasswordV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Remove the password from a PDF',
    }),
    validator(
      'form',
      v.object({
        file: v.pipe(v.file(), v.description('The input PDF document')),
        password: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The password required to open the file.'),
          v.metadata({ examples: ['pa$$word'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/remove_restrictions',
    describeRoute({
      description: 'Remove all the restrictions from a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/remove-restrictions',
      },
      operationId: 'removeRestrictionsV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Remove the restrictions from a PDF',
    }),
    validator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('The input PDF document')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/remove_signatures',
    describeRoute({
      description: 'Remove the cryptographic signatures and timestamps from a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/remove-signatures',
      },
      operationId: 'removeSignaturesV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Remove the signatures from a PDF',
    }),
    validator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('The input PDF document')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reverse_pages',
    describeRoute({
      description: 'Reverse the order of the pages of a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/reverse-pages',
      },
      operationId: 'reversePagesV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Reverse the pages of a PDF',
    }),
    validator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('The input PDF document')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rotate_pages',
    describeRoute({
      description: 'Rotate one or more pages in a PDF document.',
      externalDocs: {
        description: 'Documentation and examples',
        url: 'https://www.pdfblocks.com/docs/api/v1/rotate-pages',
      },
      operationId: 'rotatePagesV1',
      responses: { '200': SuccessResponse, '4XX': ErrorResponse },
      summary: 'Rotate pages in a PDF',
    }),
    validator(
      'form',
      v.object({
        angle: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 90, 180, 270, -90, -180, -270] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(90),
              v.literal(180),
              v.literal(270),
              v.literal(-90),
              v.literal(-180),
              v.literal(-270),
            ]),
          ),
          v.description(
            'The angle of rotation of the pages. Positive angles rotate the pages clockwise. Negative angles rotate the pages counter-clockwise.',
          ),
          v.metadata({ examples: [90] }),
        ),
        file: v.pipe(v.file(), v.description('The input PDF document')),
        first_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The first page of the range to rotate in the PDF document. If empty, it defaults to the first page of the document.',
            ),
          ),
        ),
        last_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The last page of the range to rotate in the PDF document. If empty, it defaults to the last page of the document.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
