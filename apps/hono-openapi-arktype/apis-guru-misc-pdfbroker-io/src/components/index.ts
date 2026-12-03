import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ColorDtoSchema = type({
  'B?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 255',
  ).describe('Get or sets B value of RGB color'),
  'G?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 255',
  ).describe('Get or sets G value of RGB color'),
  'R?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 255',
  ).describe('Get or sets R value of RGB color'),
  '+': 'reject',
})
  .describe('Set color')
  .configure({ ref: 'ColorDto' })

export type ColorDto = typeof ColorDtoSchema.infer

export const ErrorResponseDtoSchema = type({
  'Description?': 'string | null',
  'ErrorMessage?': type('string | null').describe(
    'If any error occurs the message will be displayed in here',
  ),
  'StatusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ErrorResponseDto' })

export type ErrorResponseDto = typeof ErrorResponseDtoSchema.infer

export const PdfMetadataDtoSchema = type({
  'Author?': type('string | null').describe('Pdf document author'),
  'EnableAdd?': type('boolean').describe(
    'Enables or disables adding or modifying text annotations and interactive\r\nform fields.',
  ),
  'EnableCopy?': type('boolean').describe('Enables or disables copying of text and graphics.'),
  'EnableModify?': type('boolean').describe(
    'Enables or disables modifying document contents (other than text annotations and \r\ninteractive form fields).',
  ),
  'EnablePrinting?': type('boolean').describe('Enables or disables printing.'),
  'Keywords?': type('string[] | null').describe('Pdf document keywords'),
  'OwnerPassword?': type('string | null').describe(
    'Specifies the owner password that will protect full access to any generated PDF documents.',
  ),
  'Subject?': type('string | null').describe('Pdf document subject'),
  'Title?': type('string | null').describe('Pdf document title'),
  'UserPassword?': type('string | null').describe(
    'Specifies the user password that will protect access to any generated PDF documents.',
  ),
  '+': 'reject',
})
  .describe('Enter meta data for pdf document')
  .configure({ ref: 'PdfMetadataDto' })

export type PdfMetadataDto = typeof PdfMetadataDtoSchema.infer

export const FoRequestDtoSchema = type({
  'FoDocumentBase64String?': type('string | null').describe(
    'This is the complete XSL-FO document provided using Base64 encoding.',
  ),
  'Metadata?': PdfMetadataDtoSchema,
  'Resources?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
    ),
  '+': 'reject',
})
  .describe(
    'The basic request with the XSL-FO document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  )
  .configure({ ref: 'FoRequestDto' })

export type FoRequestDto = typeof FoRequestDtoSchema.infer

export const FoTransformRequestDtoSchema = type({
  'FoDocumentBase64String?': type('string | null').describe(
    'This is the complete XSL-FO document provided using Base64 encoding.',
  ),
  'Metadata?': PdfMetadataDtoSchema,
  'Resources?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
    ),
  'XmlDataDocumentBase64String?': type('string | null').describe(
    'This is xml data document on which the XSL-FO transform document is applied. Provided using Base64 encoding.',
  ),
  '+': 'reject',
})
  .describe(
    'The XSL-FO transform document and xml data document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  )
  .configure({ ref: 'FoTransformRequestDto' })

export type FoTransformRequestDto = typeof FoTransformRequestDtoSchema.infer

export const FontStyleSchema = type('0 | 1 | 2 | 3')
  .describe('Font style enum representing Regular, Bold, Italic, BoldItalic')
  .configure({ ref: 'FontStyle' })

export type FontStyle = typeof FontStyleSchema.infer

export const FontDtoSchema = type({
  'Name?': type('string | null').describe('Gets the name of the font'),
  'Size?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the size of the font'),
  'Style?': FontStyleSchema,
  '+': 'reject',
})
  .describe('The Font dto object')
  .configure({ ref: 'FontDto' })

export type FontDto = typeof FontDtoSchema.infer

export const ImageResponseDtoSchema = type({
  'ErrorMessage?': type('string | null').describe(
    'If any error occurs the message will be displayed in here',
  ),
  'ImageBase64String?': type('string | null').describe(
    'The Base64 encoded string that is the image file. This is a complete data uri, including media type that can be used directly as src on a img-tag e.g.',
  ),
  '+': 'reject',
})
  .describe(
    'When setting the Accept-header in the request to "application/json" the image file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "image/jpeg", "image/png" or "image/gif".',
  )
  .configure({ ref: 'ImageResponseDto' })

export type ImageResponseDto = typeof ImageResponseDtoSchema.infer

export const PdfConcatenationRequestDtoSchema = type({
  'PdfDocumentsAsBase64String?': type('string[] | null').describe(
    'The list of Pdf documents encoded as Base64 strings.',
  ),
  '+': 'reject',
})
  .describe('Request to concatenate a list of Pdf documents to a single Pdf document.')
  .configure({ ref: 'PdfConcatenationRequestDto' })

export type PdfConcatenationRequestDto = typeof PdfConcatenationRequestDtoSchema.infer

export const PdfResponseDtoSchema = type({
  'ErrorMessage?': type('string | null').describe(
    'If any error occurs the message will be displayed in here',
  ),
  'PdfFileBase64String?': type('string | null').describe(
    'The Base64 encoded string that is the pdf file.',
  ),
  '+': 'reject',
})
  .describe(
    'When setting the Accept-header in the request to "application/json" the content of the pdf file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "application/pdf".',
  )
  .configure({ ref: 'PdfResponseDto' })

export type PdfResponseDto = typeof PdfResponseDtoSchema.infer

export const PdfToImageOptionsSchema = type({
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Set the height of the output image, default value is width of source document. To scale height, and keeping proportions, do not set width;',
  ),
  'HorizontalResolution?': type('number').describe(
    'Set the horizontal resolution, default is 96 dpi;',
  ),
  'ImageFormat?': type('string | null').describe(
    'Valid options are "image/jpeg", "image/png" or "image/gif". Default is "image/png"',
  ),
  'JpegQuality?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sets the quality of jpeg images, range 0 to 100, default is 75',
  ),
  'PageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Which page of the pdf file to generate image from, default is first page',
  ),
  'PngCompressionLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Sets the png compression level, range 1 - 9, default is 6'),
  'Transparent?': type('boolean').describe(
    'Keep the background of the image transparent. This setting is not available in JPEG-files, since transparency is not supported in the JPEG format.',
  ),
  'VerticalResolution?': type('number').describe('Set the vertical resolution, default is 96 dpi;'),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Set the width of the output image, default value is width of source document. To scale width, and keeping proportions, do not set height;',
  ),
  '+': 'reject',
}).configure({ ref: 'PdfToImageOptions' })

export type PdfToImageOptions = typeof PdfToImageOptionsSchema.infer

export const PdfToImageRequestDtoSchema = type({
  'Options?': PdfToImageOptionsSchema,
  'PdfFileBase64String?': type('string | null').describe(
    'The pdf file to generate image from, as Base64 encoded string.',
  ),
  '+': 'reject',
}).configure({ ref: 'PdfToImageRequestDto' })

export type PdfToImageRequestDto = typeof PdfToImageRequestDtoSchema.infer

export const XOriginPointSchema = type('0 | 1 | 2').configure({ ref: 'XOriginPoint' })

export type XOriginPoint = typeof XOriginPointSchema.infer

export const YOriginPointSchema = type('0 | 1 | 2').configure({ ref: 'YOriginPoint' })

export type YOriginPoint = typeof YOriginPointSchema.infer

export const PdfWriteStringOptionsSchema = type({
  'Font?': FontDtoSchema,
  'PageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Get or set which page in the pdf to write on, default is first page.',
  ),
  'Text?': type('string | null').describe('The text to write in the pdf'),
  'TextColor?': ColorDtoSchema,
  'XOrigin?': XOriginPointSchema,
  'XPosition?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Get or set the X axis position on where to write string, in reference to XOrigin.'),
  'YOrigin?': YOriginPointSchema,
  'YPosition?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Get or set the Y axis position on where to write string, in reference to YOrigin.'),
  '+': 'reject',
})
  .describe('Options for writing string in pdf page;')
  .configure({ ref: 'PdfWriteStringOptions' })

export type PdfWriteStringOptions = typeof PdfWriteStringOptionsSchema.infer

export const PdfWriteStringRequestDtoSchema = type({
  'FontFileBase64String?': type('string | null').describe(
    'System fonts are available, but you can provide your own font file to be embedded in the pdf document. Send font as Base64 encoded string.',
  ),
  'Options?': PdfWriteStringOptionsSchema,
  'PdfFileBase64String?': type('string | null').describe(
    'The pdf file to add text to, as Base64 encoded string.',
  ),
  '+': 'reject',
})
  .describe('The request dto object to write a string on pdf page')
  .configure({ ref: 'PdfWriteStringRequestDto' })

export type PdfWriteStringRequestDto = typeof PdfWriteStringRequestDtoSchema.infer

export const WkHtmlToPdfRequestDtoSchema = type({
  'HtmlBase64String?': type('string | null').describe(
    'Base64 encoded string with html. If property Url is set, it will be used, not HtmlBase64String.',
  ),
  'Resources?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'This is a set of key-value pairs of digital resources like images that is referenced in the HtmlBase64String document. It uses the filename including relative path as key and the data is provided as a Base64 encoded string.',
    ),
  'Url?': type('string | null').describe(
    'The url to generate pdf from. Url has precedence over HtmlBase64String value if both are set.',
  ),
  'WkHtmlToPdfArguments?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Command line arguments passed to wkhtmltopdf.'),
  '+': 'reject',
})
  .describe(
    'WkHtmlToPdfRequestDto is the data transfer object for generating a pdf using wkhtmltopdf;',
  )
  .configure({ ref: 'WkHtmlToPdfRequestDto' })

export type WkHtmlToPdfRequestDto = typeof WkHtmlToPdfRequestDtoSchema.infer

export const OAuth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { pdfbroker: 'Scope to access the PdfBroker API.' },
      tokenUrl: 'https://login.pdfbroker.io/connect/token',
    },
  },
  type: 'oauth2',
}
