import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ColorDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      B: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(255),
        ),
        v.description('Get or sets B value of RGB color'),
        v.metadata({ readOnly: true }),
      ),
      G: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(255),
        ),
        v.description('Get or sets G value of RGB color'),
        v.metadata({ readOnly: true }),
      ),
      R: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(255),
        ),
        v.description('Get or sets R value of RGB color'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Set color'),
)

export type ColorDto = v.InferOutput<typeof ColorDtoSchema>

export const ErrorResponseDtoSchema = v.partial(
  v.strictObject({
    Description: v.nullable(v.string()),
    ErrorMessage: v.pipe(
      v.nullable(v.string()),
      v.description('If any error occurs the message will be displayed in here'),
    ),
    StatusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ErrorResponseDto = v.InferOutput<typeof ErrorResponseDtoSchema>

export const PdfMetadataDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Author: v.pipe(v.nullable(v.string()), v.description('Pdf document author')),
      EnableAdd: v.pipe(
        v.boolean(),
        v.description(
          'Enables or disables adding or modifying text annotations and interactive\r\nform fields.',
        ),
      ),
      EnableCopy: v.pipe(
        v.boolean(),
        v.description('Enables or disables copying of text and graphics.'),
      ),
      EnableModify: v.pipe(
        v.boolean(),
        v.description(
          'Enables or disables modifying document contents (other than text annotations and \r\ninteractive form fields).',
        ),
      ),
      EnablePrinting: v.pipe(v.boolean(), v.description('Enables or disables printing.')),
      Keywords: v.pipe(v.nullable(v.array(v.string())), v.description('Pdf document keywords')),
      OwnerPassword: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the owner password that will protect full access to any generated PDF documents.',
        ),
      ),
      Subject: v.pipe(v.nullable(v.string()), v.description('Pdf document subject')),
      Title: v.pipe(v.nullable(v.string()), v.description('Pdf document title')),
      UserPassword: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the user password that will protect access to any generated PDF documents.',
        ),
      ),
    }),
  ),
  v.description('Enter meta data for pdf document'),
)

export type PdfMetadataDto = v.InferOutput<typeof PdfMetadataDtoSchema>

export const FoRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      FoDocumentBase64String: v.pipe(
        v.nullable(v.string()),
        v.description('This is the complete XSL-FO document provided using Base64 encoding.'),
      ),
      Metadata: PdfMetadataDtoSchema,
      Resources: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
        ),
      ),
    }),
  ),
  v.description(
    'The basic request with the XSL-FO document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  ),
)

export type FoRequestDto = v.InferOutput<typeof FoRequestDtoSchema>

export const FoTransformRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      FoDocumentBase64String: v.pipe(
        v.nullable(v.string()),
        v.description('This is the complete XSL-FO document provided using Base64 encoding.'),
      ),
      Metadata: PdfMetadataDtoSchema,
      Resources: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
        ),
      ),
      XmlDataDocumentBase64String: v.pipe(
        v.nullable(v.string()),
        v.description(
          'This is xml data document on which the XSL-FO transform document is applied. Provided using Base64 encoding.',
        ),
      ),
    }),
  ),
  v.description(
    'The XSL-FO transform document and xml data document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  ),
)

export type FoTransformRequestDto = v.InferOutput<typeof FoTransformRequestDtoSchema>

export const FontStyleSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Font style enum representing Regular, Bold, Italic, BoldItalic'),
)

export type FontStyle = v.InferOutput<typeof FontStyleSchema>

export const FontDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(
        v.nullable(v.string()),
        v.description('Gets the name of the font'),
        v.metadata({ readOnly: true }),
      ),
      Size: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the size of the font'),
        v.metadata({ readOnly: true }),
      ),
      Style: FontStyleSchema,
    }),
  ),
  v.description('The Font dto object'),
)

export type FontDto = v.InferOutput<typeof FontDtoSchema>

export const ImageResponseDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      ErrorMessage: v.pipe(
        v.nullable(v.string()),
        v.description('If any error occurs the message will be displayed in here'),
      ),
      ImageBase64String: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The Base64 encoded string that is the image file. This is a complete data uri, including media type that can be used directly as src on a img-tag e.g.',
        ),
      ),
    }),
  ),
  v.description(
    'When setting the Accept-header in the request to "application/json" the image file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "image/jpeg", "image/png" or "image/gif".',
  ),
)

export type ImageResponseDto = v.InferOutput<typeof ImageResponseDtoSchema>

export const PdfConcatenationRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      PdfDocumentsAsBase64String: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The list of Pdf documents encoded as Base64 strings.'),
      ),
    }),
  ),
  v.description('Request to concatenate a list of Pdf documents to a single Pdf document.'),
)

export type PdfConcatenationRequestDto = v.InferOutput<typeof PdfConcatenationRequestDtoSchema>

export const PdfResponseDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      ErrorMessage: v.pipe(
        v.nullable(v.string()),
        v.description('If any error occurs the message will be displayed in here'),
      ),
      PdfFileBase64String: v.pipe(
        v.nullable(v.string()),
        v.description('The Base64 encoded string that is the pdf file.'),
      ),
    }),
  ),
  v.description(
    'When setting the Accept-header in the request to "application/json" the content of the pdf file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "application/pdf".',
  ),
)

export type PdfResponseDto = v.InferOutput<typeof PdfResponseDtoSchema>

export const PdfToImageOptionsSchema = v.partial(
  v.strictObject({
    Height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Set the height of the output image, default value is width of source document. To scale height, and keeping proportions, do not set width;',
      ),
    ),
    HorizontalResolution: v.pipe(
      v.number(),
      v.description('Set the horizontal resolution, default is 96 dpi;'),
    ),
    ImageFormat: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Valid options are "image/jpeg", "image/png" or "image/gif". Default is "image/png"',
      ),
    ),
    JpegQuality: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sets the quality of jpeg images, range 0 to 100, default is 75'),
    ),
    PageNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Which page of the pdf file to generate image from, default is first page'),
    ),
    PngCompressionLevel: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sets the png compression level, range 1 - 9, default is 6'),
    ),
    Transparent: v.pipe(
      v.boolean(),
      v.description(
        'Keep the background of the image transparent. This setting is not available in JPEG-files, since transparency is not supported in the JPEG format.',
      ),
    ),
    VerticalResolution: v.pipe(
      v.number(),
      v.description('Set the vertical resolution, default is 96 dpi;'),
    ),
    Width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Set the width of the output image, default value is width of source document. To scale width, and keeping proportions, do not set height;',
      ),
    ),
  }),
)

export type PdfToImageOptions = v.InferOutput<typeof PdfToImageOptionsSchema>

export const PdfToImageRequestDtoSchema = v.partial(
  v.strictObject({
    Options: PdfToImageOptionsSchema,
    PdfFileBase64String: v.pipe(
      v.nullable(v.string()),
      v.description('The pdf file to generate image from, as Base64 encoded string.'),
    ),
  }),
)

export type PdfToImageRequestDto = v.InferOutput<typeof PdfToImageRequestDtoSchema>

export const XOriginPointSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type XOriginPoint = v.InferOutput<typeof XOriginPointSchema>

export const YOriginPointSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type YOriginPoint = v.InferOutput<typeof YOriginPointSchema>

export const PdfWriteStringOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      Font: FontDtoSchema,
      PageNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Get or set which page in the pdf to write on, default is first page.'),
      ),
      Text: v.pipe(v.nullable(v.string()), v.description('The text to write in the pdf')),
      TextColor: ColorDtoSchema,
      XOrigin: XOriginPointSchema,
      XPosition: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Get or set the X axis position on where to write string, in reference to XOrigin.',
        ),
      ),
      YOrigin: YOriginPointSchema,
      YPosition: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Get or set the Y axis position on where to write string, in reference to YOrigin.',
        ),
      ),
    }),
  ),
  v.description('Options for writing string in pdf page;'),
)

export type PdfWriteStringOptions = v.InferOutput<typeof PdfWriteStringOptionsSchema>

export const PdfWriteStringRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      FontFileBase64String: v.pipe(
        v.nullable(v.string()),
        v.description(
          'System fonts are available, but you can provide your own font file to be embedded in the pdf document. Send font as Base64 encoded string.',
        ),
      ),
      Options: PdfWriteStringOptionsSchema,
      PdfFileBase64String: v.pipe(
        v.nullable(v.string()),
        v.description('The pdf file to add text to, as Base64 encoded string.'),
      ),
    }),
  ),
  v.description('The request dto object to write a string on pdf page'),
)

export type PdfWriteStringRequestDto = v.InferOutput<typeof PdfWriteStringRequestDtoSchema>

export const WkHtmlToPdfRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      HtmlBase64String: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Base64 encoded string with html. If property Url is set, it will be used, not HtmlBase64String.',
        ),
      ),
      Resources: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'This is a set of key-value pairs of digital resources like images that is referenced in the HtmlBase64String document. It uses the filename including relative path as key and the data is provided as a Base64 encoded string.',
        ),
      ),
      Url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The url to generate pdf from. Url has precedence over HtmlBase64String value if both are set.',
        ),
      ),
      WkHtmlToPdfArguments: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Command line arguments passed to wkhtmltopdf.'),
      ),
    }),
  ),
  v.description(
    'WkHtmlToPdfRequestDto is the data transfer object for generating a pdf using wkhtmltopdf;',
  ),
)

export type WkHtmlToPdfRequestDto = v.InferOutput<typeof WkHtmlToPdfRequestDtoSchema>

export const OAuth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { pdfbroker: 'Scope to access the PdfBroker API.' },
      tokenUrl: 'https://login.pdfbroker.io/connect/token',
    },
  },
  type: 'oauth2',
}

export const getApiPdfHandler = defineHandler({})

export const postApiPdfPdfconcatHandler = defineHandler({
  form: v.partial(
    v.object({
      pdfdocument1: v.pipe(
        v.file(),
        v.description('Add pdf files to be concatenated into single file'),
      ),
      pdfdocument2: v.pipe(
        v.file(),
        v.description('You can add more than two files in the same request'),
      ),
    }),
  ),
  json: PdfConcatenationRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfPdftoimageHandler = defineHandler({
  form: v.partial(
    v.object({
      options: v.pipe(
        v.string(),
        v.description(
          'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
        ),
      ),
      pdfdocument: v.pipe(
        v.file(),
        v.description('An entry named pdfdocument is required in the multipart/form-data request'),
      ),
    }),
  ),
  json: PdfToImageRequestDtoSchema,
  response: ImageResponseDtoSchema,
})

export const postApiPdfPdfwritestringHandler = defineHandler({
  form: v.partial(
    v.object({
      fontfile: v.pipe(
        v.file(),
        v.description('Optional entry to attach your own TrueType font file to style string'),
      ),
      options: v.pipe(
        v.string(),
        v.description(
          'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
        ),
      ),
      pdfdocument: v.pipe(
        v.file(),
        v.description('An entry named pdfdocument is required in the multipart/form-data request'),
      ),
    }),
  ),
  json: PdfWriteStringRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfWkhtmltopdfHandler = defineHandler({
  json: WkHtmlToPdfRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfXslfoHandler = defineHandler({
  form: v.partial(
    v.object({
      fodocument: v.pipe(
        v.file(),
        v.description('An entry named fodocument is required in the multipart/form-data request'),
      ),
      metadata: v.pipe(
        v.nullable(v.string()),
        v.description('Add pdf document metadata like title, author, subject and keywords'),
      ),
      resources: v.pipe(
        v.file(),
        v.description(
          'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
        ),
      ),
    }),
  ),
  json: FoRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfXslfowithtransformHandler = defineHandler({
  form: v.partial(
    v.object({
      fodocument: v.pipe(
        v.file(),
        v.description(
          'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
        ),
      ),
      resources: v.pipe(
        v.file(),
        v.description(
          'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
        ),
      ),
      xmldatadocument: v.pipe(
        v.file(),
        v.description(
          'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
        ),
      ),
    }),
  ),
  json: FoTransformRequestDtoSchema,
  response: PdfResponseDtoSchema,
})
