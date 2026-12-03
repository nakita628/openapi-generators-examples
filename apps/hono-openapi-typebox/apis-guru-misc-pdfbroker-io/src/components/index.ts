import { Type, type Static } from 'typebox'

export const ColorDtoSchema = Type.Object(
  {
    B: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 255,
        description: 'Get or sets B value of RGB color',
        readOnly: true,
      }),
    ),
    G: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 255,
        description: 'Get or sets G value of RGB color',
        readOnly: true,
      }),
    ),
    R: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 255,
        description: 'Get or sets R value of RGB color',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ColorDto', additionalProperties: false, description: 'Set color' },
)

export type ColorDto = Static<typeof ColorDtoSchema>

export const ErrorResponseDtoSchema = Type.Object(
  {
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ErrorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'If any error occurs the message will be displayed in here' }),
        Type.Null(),
      ]),
    ),
    StatusCode: Type.Optional(Type.Integer()),
  },
  { ref: 'ErrorResponseDto', additionalProperties: false },
)

export type ErrorResponseDto = Static<typeof ErrorResponseDtoSchema>

export const PdfMetadataDtoSchema = Type.Object(
  {
    Author: Type.Optional(
      Type.Union([Type.String({ description: 'Pdf document author' }), Type.Null()]),
    ),
    EnableAdd: Type.Optional(
      Type.Boolean({
        description:
          'Enables or disables adding or modifying text annotations and interactive\r\nform fields.',
      }),
    ),
    EnableCopy: Type.Optional(
      Type.Boolean({ description: 'Enables or disables copying of text and graphics.' }),
    ),
    EnableModify: Type.Optional(
      Type.Boolean({
        description:
          'Enables or disables modifying document contents (other than text annotations and \r\ninteractive form fields).',
      }),
    ),
    EnablePrinting: Type.Optional(Type.Boolean({ description: 'Enables or disables printing.' })),
    Keywords: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Pdf document keywords' }),
        Type.Null(),
      ]),
    ),
    OwnerPassword: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the owner password that will protect full access to any generated PDF documents.',
        }),
        Type.Null(),
      ]),
    ),
    Subject: Type.Optional(
      Type.Union([Type.String({ description: 'Pdf document subject' }), Type.Null()]),
    ),
    Title: Type.Optional(
      Type.Union([Type.String({ description: 'Pdf document title' }), Type.Null()]),
    ),
    UserPassword: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the user password that will protect access to any generated PDF documents.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PdfMetadataDto',
    additionalProperties: false,
    description: 'Enter meta data for pdf document',
  },
)

export type PdfMetadataDto = Static<typeof PdfMetadataDtoSchema>

export const FoRequestDtoSchema = Type.Object(
  {
    FoDocumentBase64String: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This is the complete XSL-FO document provided using Base64 encoding.',
        }),
        Type.Null(),
      ]),
    ),
    Metadata: Type.Optional(PdfMetadataDtoSchema),
    Resources: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'FoRequestDto',
    additionalProperties: false,
    description:
      'The basic request with the XSL-FO document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  },
)

export type FoRequestDto = Static<typeof FoRequestDtoSchema>

export const FoTransformRequestDtoSchema = Type.Object(
  {
    FoDocumentBase64String: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This is the complete XSL-FO document provided using Base64 encoding.',
        }),
        Type.Null(),
      ]),
    ),
    Metadata: Type.Optional(PdfMetadataDtoSchema),
    Resources: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
        }),
        Type.Null(),
      ]),
    ),
    XmlDataDocumentBase64String: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This is xml data document on which the XSL-FO transform document is applied. Provided using Base64 encoding.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'FoTransformRequestDto',
    additionalProperties: false,
    description:
      'The XSL-FO transform document and xml data document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  },
)

export type FoTransformRequestDto = Static<typeof FoTransformRequestDtoSchema>

export const FontStyleSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'FontStyle',
    description: 'Font style enum representing Regular, Bold, Italic, BoldItalic',
  },
)

export type FontStyle = Static<typeof FontStyleSchema>

export const FontDtoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the name of the font', readOnly: true }),
        Type.Null(),
      ]),
    ),
    Size: Type.Optional(Type.Number({ description: 'Gets the size of the font', readOnly: true })),
    Style: Type.Optional(FontStyleSchema),
  },
  { ref: 'FontDto', additionalProperties: false, description: 'The Font dto object' },
)

export type FontDto = Static<typeof FontDtoSchema>

export const ImageResponseDtoSchema = Type.Object(
  {
    ErrorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'If any error occurs the message will be displayed in here' }),
        Type.Null(),
      ]),
    ),
    ImageBase64String: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Base64 encoded string that is the image file. This is a complete data uri, including media type that can be used directly as src on a img-tag e.g.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ImageResponseDto',
    additionalProperties: false,
    description:
      'When setting the Accept-header in the request to "application/json" the image file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "image/jpeg", "image/png" or "image/gif".',
  },
)

export type ImageResponseDto = Static<typeof ImageResponseDtoSchema>

export const PdfConcatenationRequestDtoSchema = Type.Object(
  {
    PdfDocumentsAsBase64String: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The list of Pdf documents encoded as Base64 strings.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PdfConcatenationRequestDto',
    additionalProperties: false,
    description: 'Request to concatenate a list of Pdf documents to a single Pdf document.',
  },
)

export type PdfConcatenationRequestDto = Static<typeof PdfConcatenationRequestDtoSchema>

export const PdfResponseDtoSchema = Type.Object(
  {
    ErrorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'If any error occurs the message will be displayed in here' }),
        Type.Null(),
      ]),
    ),
    PdfFileBase64String: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Base64 encoded string that is the pdf file.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PdfResponseDto',
    additionalProperties: false,
    description:
      'When setting the Accept-header in the request to "application/json" the content of the pdf file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "application/pdf".',
  },
)

export type PdfResponseDto = Static<typeof PdfResponseDtoSchema>

export const PdfToImageOptionsSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Integer({
        description:
          'Set the height of the output image, default value is width of source document. To scale height, and keeping proportions, do not set width;',
      }),
    ),
    HorizontalResolution: Type.Optional(
      Type.Number({ description: 'Set the horizontal resolution, default is 96 dpi;' }),
    ),
    ImageFormat: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Valid options are "image/jpeg", "image/png" or "image/gif". Default is "image/png"',
        }),
        Type.Null(),
      ]),
    ),
    JpegQuality: Type.Optional(
      Type.Integer({
        description: 'Sets the quality of jpeg images, range 0 to 100, default is 75',
      }),
    ),
    PageNumber: Type.Optional(
      Type.Integer({
        description: 'Which page of the pdf file to generate image from, default is first page',
      }),
    ),
    PngCompressionLevel: Type.Optional(
      Type.Integer({ description: 'Sets the png compression level, range 1 - 9, default is 6' }),
    ),
    Transparent: Type.Optional(
      Type.Boolean({
        description:
          'Keep the background of the image transparent. This setting is not available in JPEG-files, since transparency is not supported in the JPEG format.',
      }),
    ),
    VerticalResolution: Type.Optional(
      Type.Number({ description: 'Set the vertical resolution, default is 96 dpi;' }),
    ),
    Width: Type.Optional(
      Type.Integer({
        description:
          'Set the width of the output image, default value is width of source document. To scale width, and keeping proportions, do not set height;',
      }),
    ),
  },
  { ref: 'PdfToImageOptions', additionalProperties: false },
)

export type PdfToImageOptions = Static<typeof PdfToImageOptionsSchema>

export const PdfToImageRequestDtoSchema = Type.Object(
  {
    Options: Type.Optional(PdfToImageOptionsSchema),
    PdfFileBase64String: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The pdf file to generate image from, as Base64 encoded string.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PdfToImageRequestDto', additionalProperties: false },
)

export type PdfToImageRequestDto = Static<typeof PdfToImageRequestDtoSchema>

export const XOriginPointSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'XOriginPoint',
})

export type XOriginPoint = Static<typeof XOriginPointSchema>

export const YOriginPointSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'YOriginPoint',
})

export type YOriginPoint = Static<typeof YOriginPointSchema>

export const PdfWriteStringOptionsSchema = Type.Object(
  {
    Font: Type.Optional(FontDtoSchema),
    PageNumber: Type.Optional(
      Type.Integer({
        description: 'Get or set which page in the pdf to write on, default is first page.',
      }),
    ),
    Text: Type.Optional(
      Type.Union([Type.String({ description: 'The text to write in the pdf' }), Type.Null()]),
    ),
    TextColor: Type.Optional(ColorDtoSchema),
    XOrigin: Type.Optional(XOriginPointSchema),
    XPosition: Type.Optional(
      Type.Number({
        description:
          'Get or set the X axis position on where to write string, in reference to XOrigin.',
      }),
    ),
    YOrigin: Type.Optional(YOriginPointSchema),
    YPosition: Type.Optional(
      Type.Number({
        description:
          'Get or set the Y axis position on where to write string, in reference to YOrigin.',
      }),
    ),
  },
  {
    ref: 'PdfWriteStringOptions',
    additionalProperties: false,
    description: 'Options for writing string in pdf page;',
  },
)

export type PdfWriteStringOptions = Static<typeof PdfWriteStringOptionsSchema>

export const PdfWriteStringRequestDtoSchema = Type.Object(
  {
    FontFileBase64String: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'System fonts are available, but you can provide your own font file to be embedded in the pdf document. Send font as Base64 encoded string.',
        }),
        Type.Null(),
      ]),
    ),
    Options: Type.Optional(PdfWriteStringOptionsSchema),
    PdfFileBase64String: Type.Optional(
      Type.Union([
        Type.String({ description: 'The pdf file to add text to, as Base64 encoded string.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PdfWriteStringRequestDto',
    additionalProperties: false,
    description: 'The request dto object to write a string on pdf page',
  },
)

export type PdfWriteStringRequestDto = Static<typeof PdfWriteStringRequestDtoSchema>

export const WkHtmlToPdfRequestDtoSchema = Type.Object(
  {
    HtmlBase64String: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Base64 encoded string with html. If property Url is set, it will be used, not HtmlBase64String.',
        }),
        Type.Null(),
      ]),
    ),
    Resources: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'This is a set of key-value pairs of digital resources like images that is referenced in the HtmlBase64String document. It uses the filename including relative path as key and the data is provided as a Base64 encoded string.',
        }),
        Type.Null(),
      ]),
    ),
    Url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The url to generate pdf from. Url has precedence over HtmlBase64String value if both are set.',
        }),
        Type.Null(),
      ]),
    ),
    WkHtmlToPdfArguments: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Command line arguments passed to wkhtmltopdf.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WkHtmlToPdfRequestDto',
    additionalProperties: false,
    description:
      'WkHtmlToPdfRequestDto is the data transfer object for generating a pdf using wkhtmltopdf;',
  },
)

export type WkHtmlToPdfRequestDto = Static<typeof WkHtmlToPdfRequestDtoSchema>

export const OAuth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { pdfbroker: 'Scope to access the PdfBroker API.' },
      tokenUrl: 'https://login.pdfbroker.io/connect/token',
    },
  },
  type: 'oauth2',
}
