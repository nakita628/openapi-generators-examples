import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'encryption_algorithm?': type("'AES-128' | 'AES-256'").describe(
          'The algorithm used to encrypt the PDF document.',
        ),
        file: type('File').describe('The input PDF document'),
        password: type('string')
          .and(/^[\x20-\x7e]{4,32}$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The password required to open the file.'),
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
      type({
        'allow_accessibility?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If false, accessibility programs can't read the text or images of the document.",
          ),
        'allow_assemble_document?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If false, the user can't assemble or manipulate the document."),
        'allow_change_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If false, the user can't change the content of the document."),
        'allow_comment_and_fill_form?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If false, the user can't add, edit or modify annotations or fill form fields.",
          ),
        'allow_copy_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If false, the user can't copy text and images to the clipboard."),
        'allow_fill_form?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If false, the user can't fill forms fields."),
        'allow_print?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If false, the user can't print the document."),
        'allow_print_high_resolution?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If false, the user can't print the document in high resolution."),
        'encryption_algorithm?': type("'AES-128' | 'AES-256'").describe(
          'The algorithm used to encrypt the PDF document.',
        ),
        file: type('File').describe('The input PDF document'),
        owner_password: type('string')
          .and(/^[\x20-\x7e]{4,32}$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The password required to open and change permissions of the PDF document.'),
        'user_password?': type('string')
          .and(/^[\x20-\x7e]{4,32}$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            'The password required to open the PDF document. If the `user_password` is not set, the user will be able to open the document without a password.',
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
      type({
        file: type('File').describe('The input PDF document'),
        image: type('File').describe(
          'The image to add as a watermark. The format of the image can be either PNG or JPEG.',
        ),
        'margin?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0),
          )
          .describe('The distance in inches from the border of the page to the image watermark.'),
        'transparency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
          )
          .describe(
            'The transparency level for the image watermark from 0 (opaque) to 100 (transparent).',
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
      type({
        'color?': type("'Red' | 'Blue' | 'Gray' | 'Black'").describe(
          'The color of the text watermark.',
        ),
        file: type('File').describe('The input PDF document'),
        line_1: type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The first line of text of the watermark.'),
        'line_2?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The second line of text of the watermark.'),
        'line_3?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The third line of text of the watermark.'),
        'margin?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0),
          )
          .describe('The distance in inches from the border of the page to the text watermark.'),
        'template?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1001 & number.integer <= 66537',
          )
          .describe(
            'The [id of the text watermark template](https://www.pdfblocks.com/docs/api/v1/text-watermark-templates.pdf).',
          ),
        'transparency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
          )
          .describe(
            'The transparency level for the text watermark from 0 (opaque) to 100 (transparent).',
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
      type({
        file: type('File').describe('The input PDF document'),
        'first_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe(
            'The first page of the range to extract. If empty, it defaults to the first page of the PDF document.',
          ),
        'last_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe(
            'The last page of the range to extract. If empty, it defaults to the last page of the PDF document.',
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
      type({
        'file?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('File').describe('An input PDF document.')).array(),
          )
          .describe(
            'The array of PDF documents. PDF documents will be merged in the same order they are inserted into this array.',
          ),
      }),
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
      type({
        file: type('File').describe('The input PDF document'),
        'first_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe(
            'The first page of the range to remove from the PDF document. If empty, it defaults to the first page of the document.',
          ),
        'last_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe(
            'The last page of the range to remove from the PDF document. If empty, it defaults to the last page of the document.',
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
      type({
        file: type('File').describe('The input PDF document'),
        password: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The password required to open the file.'),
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
    validator('form', type({ file: type('File').describe('The input PDF document') })),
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
    validator('form', type({ file: type('File').describe('The input PDF document') })),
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
    validator('form', type({ file: type('File').describe('The input PDF document') })),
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
      type({
        angle: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 90 | 180 | 270 | -90 | -180 | -270')
          .describe(
            'The angle of rotation of the pages. Positive angles rotate the pages clockwise. Negative angles rotate the pages counter-clockwise.',
          ),
        file: type('File').describe('The input PDF document'),
        'first_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe(
            'The first page of the range to rotate in the PDF document. If empty, it defaults to the first page of the document.',
          ),
        'last_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe(
            'The last page of the range to rotate in the PDF document. If empty, it defaults to the last page of the document.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
