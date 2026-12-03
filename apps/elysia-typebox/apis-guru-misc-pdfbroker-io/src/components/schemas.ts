import { t } from 'elysia'

export const ColorDtoSchema = t.Object(
  {
    B: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 255,
        description: 'Get or sets B value of RGB color',
        readOnly: true,
      }),
    ),
    G: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 255,
        description: 'Get or sets G value of RGB color',
        readOnly: true,
      }),
    ),
    R: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 255,
        description: 'Get or sets R value of RGB color',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Set color' },
)

export const ErrorResponseDtoSchema = t.Object(
  {
    Description: t.Optional(t.Union([t.String(), t.Null()])),
    ErrorMessage: t.Optional(
      t.Union([
        t.String({ description: 'If any error occurs the message will be displayed in here' }),
        t.Null(),
      ]),
    ),
    StatusCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PdfMetadataDtoSchema = t.Object(
  {
    Author: t.Optional(t.Union([t.String({ description: 'Pdf document author' }), t.Null()])),
    EnableAdd: t.Optional(
      t.Boolean({
        description:
          'Enables or disables adding or modifying text annotations and interactive\r\nform fields.',
      }),
    ),
    EnableCopy: t.Optional(
      t.Boolean({ description: 'Enables or disables copying of text and graphics.' }),
    ),
    EnableModify: t.Optional(
      t.Boolean({
        description:
          'Enables or disables modifying document contents (other than text annotations and \r\ninteractive form fields).',
      }),
    ),
    EnablePrinting: t.Optional(t.Boolean({ description: 'Enables or disables printing.' })),
    Keywords: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Pdf document keywords' }), t.Null()]),
    ),
    OwnerPassword: t.Optional(
      t.Union([
        t.String({
          description:
            'Specifies the owner password that will protect full access to any generated PDF documents.',
        }),
        t.Null(),
      ]),
    ),
    Subject: t.Optional(t.Union([t.String({ description: 'Pdf document subject' }), t.Null()])),
    Title: t.Optional(t.Union([t.String({ description: 'Pdf document title' }), t.Null()])),
    UserPassword: t.Optional(
      t.Union([
        t.String({
          description:
            'Specifies the user password that will protect access to any generated PDF documents.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Enter meta data for pdf document' },
)

export const FoRequestDtoSchema = t.Object(
  {
    FoDocumentBase64String: t.Optional(
      t.Union([
        t.String({
          description: 'This is the complete XSL-FO document provided using Base64 encoding.',
        }),
        t.Null(),
      ]),
    ),
    Metadata: t.Optional(PdfMetadataDtoSchema),
    Resources: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The basic request with the XSL-FO document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  },
)

export const FoTransformRequestDtoSchema = t.Object(
  {
    FoDocumentBase64String: t.Optional(
      t.Union([
        t.String({
          description: 'This is the complete XSL-FO document provided using Base64 encoding.',
        }),
        t.Null(),
      ]),
    ),
    Metadata: t.Optional(PdfMetadataDtoSchema),
    Resources: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
        }),
        t.Null(),
      ]),
    ),
    XmlDataDocumentBase64String: t.Optional(
      t.Union([
        t.String({
          description:
            'This is xml data document on which the XSL-FO transform document is applied. Provided using Base64 encoding.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The XSL-FO transform document and xml data document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  },
)

export const FontStyleSchema = t.UnionEnum([0, 1, 2, 3], {
  description: 'Font style enum representing Regular, Bold, Italic, BoldItalic',
  default: undefined,
})

export const FontDtoSchema = t.Object(
  {
    Name: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the name of the font', readOnly: true }), t.Null()]),
    ),
    Size: t.ReadonlyOptional(
      t.Number({ format: 'float', description: 'Gets the size of the font', readOnly: true }),
    ),
    Style: t.Optional(FontStyleSchema),
  },
  { additionalProperties: false, description: 'The Font dto object' },
)

export const ImageResponseDtoSchema = t.Object(
  {
    ErrorMessage: t.Optional(
      t.Union([
        t.String({ description: 'If any error occurs the message will be displayed in here' }),
        t.Null(),
      ]),
    ),
    ImageBase64String: t.Optional(
      t.Union([
        t.String({
          description:
            'The Base64 encoded string that is the image file. This is a complete data uri, including media type that can be used directly as src on a img-tag e.g.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'When setting the Accept-header in the request to "application/json" the image file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "image/jpeg", "image/png" or "image/gif".',
  },
)

export const PdfConcatenationRequestDtoSchema = t.Object(
  {
    PdfDocumentsAsBase64String: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'The list of Pdf documents encoded as Base64 strings.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Request to concatenate a list of Pdf documents to a single Pdf document.',
  },
)

export const PdfResponseDtoSchema = t.Object(
  {
    ErrorMessage: t.Optional(
      t.Union([
        t.String({ description: 'If any error occurs the message will be displayed in here' }),
        t.Null(),
      ]),
    ),
    PdfFileBase64String: t.Optional(
      t.Union([
        t.String({ description: 'The Base64 encoded string that is the pdf file.' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'When setting the Accept-header in the request to "application/json" the content of the pdf file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "application/pdf".',
  },
)

export const PdfToImageOptionsSchema = t.Object(
  {
    Height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Set the height of the output image, default value is width of source document. To scale height, and keeping proportions, do not set width;',
      }),
    ),
    HorizontalResolution: t.Optional(
      t.Number({
        format: 'double',
        description: 'Set the horizontal resolution, default is 96 dpi;',
      }),
    ),
    ImageFormat: t.Optional(
      t.Union([
        t.String({
          description:
            'Valid options are "image/jpeg", "image/png" or "image/gif". Default is "image/png"',
        }),
        t.Null(),
      ]),
    ),
    JpegQuality: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Sets the quality of jpeg images, range 0 to 100, default is 75',
      }),
    ),
    PageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Which page of the pdf file to generate image from, default is first page',
      }),
    ),
    PngCompressionLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Sets the png compression level, range 1 - 9, default is 6',
      }),
    ),
    Transparent: t.Optional(
      t.Boolean({
        description:
          'Keep the background of the image transparent. This setting is not available in JPEG-files, since transparency is not supported in the JPEG format.',
      }),
    ),
    VerticalResolution: t.Optional(
      t.Number({
        format: 'double',
        description: 'Set the vertical resolution, default is 96 dpi;',
      }),
    ),
    Width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Set the width of the output image, default value is width of source document. To scale width, and keeping proportions, do not set height;',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PdfToImageRequestDtoSchema = t.Object(
  {
    Options: t.Optional(PdfToImageOptionsSchema),
    PdfFileBase64String: t.Optional(
      t.Union([
        t.String({ description: 'The pdf file to generate image from, as Base64 encoded string.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const XOriginPointSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const YOriginPointSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PdfWriteStringOptionsSchema = t.Object(
  {
    Font: t.Optional(FontDtoSchema),
    PageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Get or set which page in the pdf to write on, default is first page.',
      }),
    ),
    Text: t.Optional(
      t.Union([t.String({ description: 'The text to write in the pdf' }), t.Null()]),
    ),
    TextColor: t.Optional(ColorDtoSchema),
    XOrigin: t.Optional(XOriginPointSchema),
    XPosition: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Get or set the X axis position on where to write string, in reference to XOrigin.',
      }),
    ),
    YOrigin: t.Optional(YOriginPointSchema),
    YPosition: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Get or set the Y axis position on where to write string, in reference to YOrigin.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Options for writing string in pdf page;' },
)

export const PdfWriteStringRequestDtoSchema = t.Object(
  {
    FontFileBase64String: t.Optional(
      t.Union([
        t.String({
          description:
            'System fonts are available, but you can provide your own font file to be embedded in the pdf document. Send font as Base64 encoded string.',
        }),
        t.Null(),
      ]),
    ),
    Options: t.Optional(PdfWriteStringOptionsSchema),
    PdfFileBase64String: t.Optional(
      t.Union([
        t.String({ description: 'The pdf file to add text to, as Base64 encoded string.' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'The request dto object to write a string on pdf page',
  },
)

export const WkHtmlToPdfRequestDtoSchema = t.Object(
  {
    HtmlBase64String: t.Optional(
      t.Union([
        t.String({
          description:
            'Base64 encoded string with html. If property Url is set, it will be used, not HtmlBase64String.',
        }),
        t.Null(),
      ]),
    ),
    Resources: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'This is a set of key-value pairs of digital resources like images that is referenced in the HtmlBase64String document. It uses the filename including relative path as key and the data is provided as a Base64 encoded string.',
        }),
        t.Null(),
      ]),
    ),
    Url: t.Optional(
      t.Union([
        t.String({
          description:
            'The url to generate pdf from. Url has precedence over HtmlBase64String value if both are set.',
        }),
        t.Null(),
      ]),
    ),
    WkHtmlToPdfArguments: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description: 'Command line arguments passed to wkhtmltopdf.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'WkHtmlToPdfRequestDto is the data transfer object for generating a pdf using wkhtmltopdf;',
  },
)
