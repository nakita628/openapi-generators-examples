import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponse, SuccessResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          encryption_algorithm: Type.Optional(
            Type.Union([Type.Literal('AES-128'), Type.Literal('AES-256')], {
              description: 'The algorithm used to encrypt the PDF document.',
              examples: ['AES-128'],
              default: 'AES-128',
            }),
          ),
          file: Type.String({ description: 'The input PDF document' }),
          password: Type.String({
            pattern: '^[\\x20-\\x7e]{4,32}$',
            minLength: 4,
            maxLength: 32,
            description: 'The password required to open the file.',
            examples: ['pa$$word'],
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
      toStandardSchemaV1(
        Type.Object({
          allow_accessibility: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_assemble_document: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_change_content: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_comment_and_fill_form: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_copy_content: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_fill_form: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_print: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_print_high_resolution: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          encryption_algorithm: Type.Optional(
            Type.Union([Type.Literal('AES-128'), Type.Literal('AES-256')], {
              description: 'The algorithm used to encrypt the PDF document.',
              examples: ['AES-128'],
              default: 'AES-128',
            }),
          ),
          file: Type.String({ description: 'The input PDF document' }),
          owner_password: Type.String({
            pattern: '^[\\x20-\\x7e]{4,32}$',
            minLength: 4,
            maxLength: 32,
            description:
              'The password required to open and change permissions of the PDF document.',
            examples: ['pa$$word'],
          }),
          user_password: Type.Optional(
            Type.String({
              pattern: '^[\\x20-\\x7e]{4,32}$',
              minLength: 4,
              maxLength: 32,
              description:
                'The password required to open the PDF document. If the `user_password` is not set, the user will be able to open the document without a password.',
              examples: ['pa$$word'],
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.String({ description: 'The input PDF document' }),
          image: Type.String({
            description:
              'The image to add as a watermark. The format of the image can be either PNG or JPEG.',
          }),
          margin: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          transparency: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          color: Type.Optional(
            Type.Union(
              [
                Type.Literal('Red'),
                Type.Literal('Blue'),
                Type.Literal('Gray'),
                Type.Literal('Black'),
              ],
              {
                description: 'The color of the text watermark.',
                examples: ['Gray'],
                default: 'Gray',
              },
            ),
          ),
          file: Type.String({ description: 'The input PDF document' }),
          line_1: Type.String({
            maxLength: 32,
            description: 'The first line of text of the watermark.',
            examples: ['Jane Doe'],
          }),
          line_2: Type.Optional(
            Type.String({
              maxLength: 32,
              description: 'The second line of text of the watermark.',
              examples: ['ACME, Inc'],
            }),
          ),
          line_3: Type.Optional(
            Type.String({
              maxLength: 32,
              description: 'The third line of text of the watermark.',
              examples: ['Confidential'],
            }),
          ),
          margin: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          template: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1001' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1001,
                  () => 'must be >= 1001',
                ),
                (value) => Number(value) <= 66537,
                () => 'must be <= 66537',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          transparency: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '75' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.String({ description: 'The input PDF document' }),
          first_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          last_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(
            Type.Array(Type.String({ description: 'An input PDF document.' }), {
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.String({ description: 'The input PDF document' }),
          first_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          last_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.String({ description: 'The input PDF document' }),
          password: Type.String({
            maxLength: 256,
            description: 'The password required to open the file.',
            examples: ['pa$$word'],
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
      toStandardSchemaV1(
        Type.Object({ file: Type.String({ description: 'The input PDF document' }) }),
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
      toStandardSchemaV1(
        Type.Object({ file: Type.String({ description: 'The input PDF document' }) }),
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
      toStandardSchemaV1(
        Type.Object({ file: Type.String({ description: 'The input PDF document' }) }),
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
      toStandardSchemaV1(
        Type.Object({
          angle: Type.Union(
            [
              Type.Literal(0),
              Type.Literal(90),
              Type.Literal(180),
              Type.Literal(270),
              Type.Literal(-90),
              Type.Literal(-180),
              Type.Literal(-270),
            ],
            {
              description:
                'The angle of rotation of the pages. Positive angles rotate the pages clockwise. Negative angles rotate the pages counter-clockwise.',
              examples: [90],
            },
          ),
          file: Type.String({ description: 'The input PDF document' }),
          first_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          last_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
