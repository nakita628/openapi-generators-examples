import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryption_algorithm: Schema.Literals(['AES-128', 'AES-256'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('AES-128')))
            .annotate({
              description: 'The algorithm used to encrypt the PDF document.',
              jsonSchemaExamples: ['AES-128'],
            }),
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          password: Schema.String.check(
            Schema.isPattern(/^[\x20-\x7e]{4,32}$/),
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description: 'The password required to open the file.',
            jsonSchemaExamples: ['pa$$word'],
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_accessibility: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                "If false, accessibility programs can't read the text or images of the document.",
            }),
          allow_assemble_document: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description: "If false, the user can't assemble or manipulate the document.",
            }),
          allow_change_content: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description: "If false, the user can't change the content of the document.",
            }),
          allow_comment_and_fill_form: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                "If false, the user can't add, edit or modify annotations or fill form fields.",
            }),
          allow_copy_content: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description: "If false, the user can't copy text and images to the clipboard.",
            }),
          allow_fill_form: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: "If false, the user can't fill forms fields." }),
          allow_print: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: "If false, the user can't print the document." }),
          allow_print_high_resolution: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description: "If false, the user can't print the document in high resolution.",
            }),
          encryption_algorithm: Schema.Literals(['AES-128', 'AES-256'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('AES-128')))
            .annotate({
              description: 'The algorithm used to encrypt the PDF document.',
              jsonSchemaExamples: ['AES-128'],
            }),
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          owner_password: Schema.String.check(
            Schema.isPattern(/^[\x20-\x7e]{4,32}$/),
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description:
              'The password required to open and change permissions of the PDF document.',
            jsonSchemaExamples: ['pa$$word'],
          }),
          user_password: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\x20-\x7e]{4,32}$/),
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description:
                'The password required to open the PDF document. If the `user_password` is not set, the user will be able to open the document without a password.',
              jsonSchemaExamples: ['pa$$word'],
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          image: Schema.instanceOf(File).annotate({
            description:
              'The image to add as a watermark. The format of the image can be either PNG or JPEG.',
          }),
          margin: Schema.String.check(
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
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({
              description:
                'The distance in inches from the border of the page to the image watermark.',
              jsonSchemaExamples: [1],
            }),
          transparency: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({
              description:
                'The transparency level for the image watermark from 0 (opaque) to 100 (transparent).',
              jsonSchemaExamples: [50],
            }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.Literals(['Red', 'Blue', 'Gray', 'Black'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('Gray')))
            .annotate({
              description: 'The color of the text watermark.',
              jsonSchemaExamples: ['Gray'],
            }),
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          line_1: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description: 'The first line of text of the watermark.',
            jsonSchemaExamples: ['Jane Doe'],
          }),
          line_2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description: 'The second line of text of the watermark.',
              jsonSchemaExamples: ['ACME, Inc'],
            }),
          ),
          line_3: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description: 'The third line of text of the watermark.',
              jsonSchemaExamples: ['Confidential'],
            }),
          ),
          margin: Schema.String.check(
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
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({
              description:
                'The distance in inches from the border of the page to the text watermark.',
              jsonSchemaExamples: [1],
            }),
          template: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1001),
              Schema.isLessThanOrEqualTo(66537),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1001)))
            .annotate({
              description:
                'The [id of the text watermark template](https://www.pdfblocks.com/docs/api/v1/text-watermark-templates.pdf).',
              jsonSchemaExamples: [1001],
            }),
          transparency: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(75)))
            .annotate({
              description:
                'The transparency level for the text watermark from 0 (opaque) to 100 (transparent).',
              jsonSchemaExamples: [75],
            }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          first_page: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The first page of the range to extract. If empty, it defaults to the first page of the PDF document.',
              }),
          ),
          last_page: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The last page of the range to extract. If empty, it defaults to the last page of the PDF document.',
              }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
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
                  Schema.instanceOf(File).annotate({ description: 'An input PDF document.' }),
                ),
              ),
            ).annotate({
              description:
                'The array of PDF documents. PDF documents will be merged in the same order they are inserted into this array.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          first_page: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The first page of the range to remove from the PDF document. If empty, it defaults to the first page of the document.',
              }),
          ),
          last_page: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The last page of the range to remove from the PDF document. If empty, it defaults to the last page of the document.',
              }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'The password required to open the file.',
            jsonSchemaExamples: ['pa$$word'],
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          angle: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 90, 180, 270, -90, -180, -270])))
            .annotate({
              description:
                'The angle of rotation of the pages. Positive angles rotate the pages clockwise. Negative angles rotate the pages counter-clockwise.',
              jsonSchemaExamples: [90],
            }),
          file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
          first_page: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The first page of the range to rotate in the PDF document. If empty, it defaults to the first page of the document.',
              }),
          ),
          last_page: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The last page of the range to rotate in the PDF document. If empty, it defaults to the last page of the document.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
