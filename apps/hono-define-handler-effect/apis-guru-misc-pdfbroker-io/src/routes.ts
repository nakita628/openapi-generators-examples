import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ColorDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    B: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ).annotate({ description: 'Get or sets B value of RGB color', readOnly: true }),
    ),
    G: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ).annotate({ description: 'Get or sets G value of RGB color', readOnly: true }),
    ),
    R: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ).annotate({ description: 'Get or sets R value of RGB color', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['B', 'G', 'R'].includes(key))),
  )
  .annotate({ description: 'Set color' })

export type ColorDto = Schema.Schema.Type<typeof ColorDtoSchema>

export const ErrorResponseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ErrorMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'If any error occurs the message will be displayed in here',
      }),
    ),
    StatusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Description', 'ErrorMessage', 'StatusCode'].includes(key)),
  ),
)

export type ErrorResponseDto = Schema.Schema.Type<typeof ErrorResponseDtoSchema>

export const PdfMetadataDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Author: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Pdf document author' }),
    ),
    EnableAdd: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enables or disables adding or modifying text annotations and interactive\r\nform fields.',
      }),
    ),
    EnableCopy: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables or disables copying of text and graphics.' }),
    ),
    EnableModify: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enables or disables modifying document contents (other than text annotations and \r\ninteractive form fields).',
      }),
    ),
    EnablePrinting: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables or disables printing.' }),
    ),
    Keywords: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'Pdf document keywords' }),
    ),
    OwnerPassword: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the owner password that will protect full access to any generated PDF documents.',
      }),
    ),
    Subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Pdf document subject' }),
    ),
    Title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Pdf document title' }),
    ),
    UserPassword: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the user password that will protect access to any generated PDF documents.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Author',
          'EnableAdd',
          'EnableCopy',
          'EnableModify',
          'EnablePrinting',
          'Keywords',
          'OwnerPassword',
          'Subject',
          'Title',
          'UserPassword',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Enter meta data for pdf document' })

export type PdfMetadataDto = Schema.Schema.Type<typeof PdfMetadataDtoSchema>

export const FoRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    FoDocumentBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'This is the complete XSL-FO document provided using Base64 encoding.',
      }),
    ),
    Metadata: Schema.optionalKey(PdfMetadataDtoSchema),
    Resources: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['FoDocumentBase64String', 'Metadata', 'Resources'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The basic request with the XSL-FO document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  })

export type FoRequestDto = Schema.Schema.Type<typeof FoRequestDtoSchema>

export const FoTransformRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    FoDocumentBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'This is the complete XSL-FO document provided using Base64 encoding.',
      }),
    ),
    Metadata: Schema.optionalKey(PdfMetadataDtoSchema),
    Resources: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
      }),
    ),
    XmlDataDocumentBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This is xml data document on which the XSL-FO transform document is applied. Provided using Base64 encoding.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['FoDocumentBase64String', 'Metadata', 'Resources', 'XmlDataDocumentBase64String'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description:
      'The XSL-FO transform document and xml data document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  })

export type FoTransformRequestDto = Schema.Schema.Type<typeof FoTransformRequestDtoSchema>

export const FontStyleSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description: 'Font style enum representing Regular, Bold, Italic, BoldItalic',
})

export type FontStyle = Schema.Schema.Type<typeof FontStyleSchema>

export const FontDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the name of the font',
        readOnly: true,
      }),
    ),
    Size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Gets the size of the font', readOnly: true }),
    ),
    Style: Schema.optionalKey(FontStyleSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Size', 'Style'].includes(key)),
    ),
  )
  .annotate({ description: 'The Font dto object' })

export type FontDto = Schema.Schema.Type<typeof FontDtoSchema>

export const ImageResponseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ErrorMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'If any error occurs the message will be displayed in here',
      }),
    ),
    ImageBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The Base64 encoded string that is the image file. This is a complete data uri, including media type that can be used directly as src on a img-tag e.g.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ErrorMessage', 'ImageBase64String'].includes(key)),
    ),
  )
  .annotate({
    description:
      'When setting the Accept-header in the request to "application/json" the image file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "image/jpeg", "image/png" or "image/gif".',
  })

export type ImageResponseDto = Schema.Schema.Type<typeof ImageResponseDtoSchema>

export const PdfConcatenationRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PdfDocumentsAsBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The list of Pdf documents encoded as Base64 strings.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PdfDocumentsAsBase64String'].includes(key)),
    ),
  )
  .annotate({
    description: 'Request to concatenate a list of Pdf documents to a single Pdf document.',
  })

export type PdfConcatenationRequestDto = Schema.Schema.Type<typeof PdfConcatenationRequestDtoSchema>

export const PdfResponseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ErrorMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'If any error occurs the message will be displayed in here',
      }),
    ),
    PdfFileBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The Base64 encoded string that is the pdf file.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ErrorMessage', 'PdfFileBase64String'].includes(key)),
    ),
  )
  .annotate({
    description:
      'When setting the Accept-header in the request to "application/json" the content of the pdf file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "application/pdf".',
  })

export type PdfResponseDto = Schema.Schema.Type<typeof PdfResponseDtoSchema>

export const PdfToImageOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    Height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Set the height of the output image, default value is width of source document. To scale height, and keeping proportions, do not set width;',
      }),
    ),
    HorizontalResolution: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Set the horizontal resolution, default is 96 dpi;' }),
    ),
    ImageFormat: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Valid options are "image/jpeg", "image/png" or "image/gif". Default is "image/png"',
      }),
    ),
    JpegQuality: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Sets the quality of jpeg images, range 0 to 100, default is 75',
      }),
    ),
    PageNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Which page of the pdf file to generate image from, default is first page',
      }),
    ),
    PngCompressionLevel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Sets the png compression level, range 1 - 9, default is 6',
      }),
    ),
    Transparent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Keep the background of the image transparent. This setting is not available in JPEG-files, since transparency is not supported in the JPEG format.',
      }),
    ),
    VerticalResolution: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Set the vertical resolution, default is 96 dpi;' }),
    ),
    Width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Set the width of the output image, default value is width of source document. To scale width, and keeping proportions, do not set height;',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'Height',
        'HorizontalResolution',
        'ImageFormat',
        'JpegQuality',
        'PageNumber',
        'PngCompressionLevel',
        'Transparent',
        'VerticalResolution',
        'Width',
      ].includes(key),
    ),
  ),
)

export type PdfToImageOptions = Schema.Schema.Type<typeof PdfToImageOptionsSchema>

export const PdfToImageRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Options: Schema.optionalKey(PdfToImageOptionsSchema),
    PdfFileBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The pdf file to generate image from, as Base64 encoded string.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Options', 'PdfFileBase64String'].includes(key)),
  ),
)

export type PdfToImageRequestDto = Schema.Schema.Type<typeof PdfToImageRequestDtoSchema>

export const XOriginPointSchema = Schema.Literals([0, 1, 2])

export type XOriginPoint = Schema.Schema.Type<typeof XOriginPointSchema>

export const YOriginPointSchema = Schema.Literals([0, 1, 2])

export type YOriginPoint = Schema.Schema.Type<typeof YOriginPointSchema>

export const PdfWriteStringOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    Font: Schema.optionalKey(FontDtoSchema),
    PageNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Get or set which page in the pdf to write on, default is first page.',
      }),
    ),
    Text: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The text to write in the pdf' }),
    ),
    TextColor: Schema.optionalKey(ColorDtoSchema),
    XOrigin: Schema.optionalKey(XOriginPointSchema),
    XPosition: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Get or set the X axis position on where to write string, in reference to XOrigin.',
      }),
    ),
    YOrigin: Schema.optionalKey(YOriginPointSchema),
    YPosition: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Get or set the Y axis position on where to write string, in reference to YOrigin.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Font',
          'PageNumber',
          'Text',
          'TextColor',
          'XOrigin',
          'XPosition',
          'YOrigin',
          'YPosition',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Options for writing string in pdf page;' })

export type PdfWriteStringOptions = Schema.Schema.Type<typeof PdfWriteStringOptionsSchema>

export const PdfWriteStringRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    FontFileBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'System fonts are available, but you can provide your own font file to be embedded in the pdf document. Send font as Base64 encoded string.',
      }),
    ),
    Options: Schema.optionalKey(PdfWriteStringOptionsSchema),
    PdfFileBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The pdf file to add text to, as Base64 encoded string.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['FontFileBase64String', 'Options', 'PdfFileBase64String'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The request dto object to write a string on pdf page' })

export type PdfWriteStringRequestDto = Schema.Schema.Type<typeof PdfWriteStringRequestDtoSchema>

export const WkHtmlToPdfRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    HtmlBase64String: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Base64 encoded string with html. If property Url is set, it will be used, not HtmlBase64String.',
      }),
    ),
    Resources: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          'This is a set of key-value pairs of digital resources like images that is referenced in the HtmlBase64String document. It uses the filename including relative path as key and the data is provided as a Base64 encoded string.',
      }),
    ),
    Url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The url to generate pdf from. Url has precedence over HtmlBase64String value if both are set.',
      }),
    ),
    WkHtmlToPdfArguments: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Command line arguments passed to wkhtmltopdf.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['HtmlBase64String', 'Resources', 'Url', 'WkHtmlToPdfArguments'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'WkHtmlToPdfRequestDto is the data transfer object for generating a pdf using wkhtmltopdf;',
  })

export type WkHtmlToPdfRequestDto = Schema.Schema.Type<typeof WkHtmlToPdfRequestDtoSchema>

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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      pdfdocument1: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'Add pdf files to be concatenated into single file',
        }),
      ),
      pdfdocument2: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'You can add more than two files in the same request',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PdfConcatenationRequestDtoSchema),
  response: Schema.toStandardSchemaV1(PdfResponseDtoSchema),
})

export const postApiPdfPdftoimageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      options: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
        }),
      ),
      pdfdocument: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'An entry named pdfdocument is required in the multipart/form-data request',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PdfToImageRequestDtoSchema),
  response: Schema.toStandardSchemaV1(ImageResponseDtoSchema),
})

export const postApiPdfPdfwritestringHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      fontfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'Optional entry to attach your own TrueType font file to style string',
        }),
      ),
      options: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
        }),
      ),
      pdfdocument: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'An entry named pdfdocument is required in the multipart/form-data request',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PdfWriteStringRequestDtoSchema),
  response: Schema.toStandardSchemaV1(PdfResponseDtoSchema),
})

export const postApiPdfWkhtmltopdfHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WkHtmlToPdfRequestDtoSchema),
  response: Schema.toStandardSchemaV1(PdfResponseDtoSchema),
})

export const postApiPdfXslfoHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      fodocument: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'An entry named fodocument is required in the multipart/form-data request',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Add pdf document metadata like title, author, subject and keywords',
        }),
      ),
      resources: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FoRequestDtoSchema),
  response: Schema.toStandardSchemaV1(PdfResponseDtoSchema),
})

export const postApiPdfXslfowithtransformHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      fodocument: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
        }),
      ),
      resources: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
        }),
      ),
      xmldatadocument: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FoTransformRequestDtoSchema),
  response: Schema.toStandardSchemaV1(PdfResponseDtoSchema),
})
