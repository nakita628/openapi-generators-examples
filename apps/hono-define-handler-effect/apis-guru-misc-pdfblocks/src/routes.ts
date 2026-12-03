import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
      schema: Schema.Struct({
        errors: Schema.optionalKey(Schema.Struct({})),
        status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        title: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      }),
    },
  },
  description: 'Error',
}
export const SuccessResponse = {
  content: {
    'application/pdf': {
      schema: Schema.instanceOf(File).annotate({ description: 'The output PDF document' }),
    },
  },
  description: 'The document was processed succesfully.',
}

export const postV1AddPasswordHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
})

export const postV1AddRestrictionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
        .annotate({ description: "If false, the user can't assemble or manipulate the document." }),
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
        .annotate({ description: "If false, the user can't change the content of the document." }),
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
        description: 'The password required to open and change permissions of the PDF document.',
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
})

export const postV1AddWatermarkImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
      image: Schema.instanceOf(File).annotate({
        description:
          'The image to add as a watermark. The format of the image can be either PNG or JPEG.',
      }),
      margin: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
          description: 'The distance in inches from the border of the page to the image watermark.',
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({
          description:
            'The transparency level for the image watermark from 0 (opaque) to 100 (transparent).',
          jsonSchemaExamples: [50],
        }),
    }),
  ),
})

export const postV1AddWatermarkTextHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      margin: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
          description: 'The distance in inches from the border of the page to the text watermark.',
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(75)))
        .annotate({
          description:
            'The transparency level for the text watermark from 0 (opaque) to 100 (transparent).',
          jsonSchemaExamples: [75],
        }),
    }),
  ),
})

export const postV1ExtractPagesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
})

export const postV1MergeDocumentsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postV1RemovePagesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
})

export const postV1RemovePasswordHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
})

export const postV1RemoveRestrictionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
    }),
  ),
})

export const postV1RemoveSignaturesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
    }),
  ),
})

export const postV1ReversePagesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'The input PDF document' }),
    }),
  ),
})

export const postV1RotatePagesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
})
