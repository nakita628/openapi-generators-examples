import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ColorDtoSchema = z
  .strictObject({
    B: z
      .int32()
      .min(0)
      .max(255)
      .meta({ description: 'Get or sets B value of RGB color', readOnly: true })
      .exactOptional(),
    G: z
      .int32()
      .min(0)
      .max(255)
      .meta({ description: 'Get or sets G value of RGB color', readOnly: true })
      .exactOptional(),
    R: z
      .int32()
      .min(0)
      .max(255)
      .meta({ description: 'Get or sets R value of RGB color', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Set color' })

export type ColorDto = z.infer<typeof ColorDtoSchema>

export const ErrorResponseDtoSchema = z.strictObject({
  Description: z.string().nullable().exactOptional(),
  ErrorMessage: z
    .string()
    .nullable()
    .meta({ description: 'If any error occurs the message will be displayed in here' })
    .exactOptional(),
  StatusCode: z.int32().exactOptional(),
})

export type ErrorResponseDto = z.infer<typeof ErrorResponseDtoSchema>

export const PdfMetadataDtoSchema = z
  .strictObject({
    Author: z.string().nullable().meta({ description: 'Pdf document author' }).exactOptional(),
    EnableAdd: z
      .boolean()
      .meta({
        description:
          'Enables or disables adding or modifying text annotations and interactive\r\nform fields.',
      })
      .exactOptional(),
    EnableCopy: z
      .boolean()
      .meta({ description: 'Enables or disables copying of text and graphics.' })
      .exactOptional(),
    EnableModify: z
      .boolean()
      .meta({
        description:
          'Enables or disables modifying document contents (other than text annotations and \r\ninteractive form fields).',
      })
      .exactOptional(),
    EnablePrinting: z
      .boolean()
      .meta({ description: 'Enables or disables printing.' })
      .exactOptional(),
    Keywords: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Pdf document keywords' })
      .exactOptional(),
    OwnerPassword: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the owner password that will protect full access to any generated PDF documents.',
      })
      .exactOptional(),
    Subject: z.string().nullable().meta({ description: 'Pdf document subject' }).exactOptional(),
    Title: z.string().nullable().meta({ description: 'Pdf document title' }).exactOptional(),
    UserPassword: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the user password that will protect access to any generated PDF documents.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Enter meta data for pdf document' })

export type PdfMetadataDto = z.infer<typeof PdfMetadataDtoSchema>

export const FoRequestDtoSchema = z
  .strictObject({
    FoDocumentBase64String: z
      .string()
      .nullable()
      .meta({ description: 'This is the complete XSL-FO document provided using Base64 encoding.' })
      .exactOptional(),
    Metadata: PdfMetadataDtoSchema.exactOptional(),
    Resources: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The basic request with the XSL-FO document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  })

export type FoRequestDto = z.infer<typeof FoRequestDtoSchema>

export const FoTransformRequestDtoSchema = z
  .strictObject({
    FoDocumentBase64String: z
      .string()
      .nullable()
      .meta({ description: 'This is the complete XSL-FO document provided using Base64 encoding.' })
      .exactOptional(),
    Metadata: PdfMetadataDtoSchema.exactOptional(),
    Resources: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'This is a set of key-value pairs of digital resources like images that is referenced in the XSL-FO document. It uses the filename as key and the data is provided as a Base64 encoded string.',
      })
      .exactOptional(),
    XmlDataDocumentBase64String: z
      .string()
      .nullable()
      .meta({
        description:
          'This is xml data document on which the XSL-FO transform document is applied. Provided using Base64 encoding.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The XSL-FO transform document and xml data document as a Base64 encoded string with a set of resources provided with a name and the data of the resource as a Base64 encoded string.',
  })

export type FoTransformRequestDto = z.infer<typeof FoTransformRequestDtoSchema>

export const FontStyleSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Font style enum representing Regular, Bold, Italic, BoldItalic' })

export type FontStyle = z.infer<typeof FontStyleSchema>

export const FontDtoSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets the name of the font', readOnly: true })
      .exactOptional(),
    Size: z
      .float32()
      .meta({ description: 'Gets the size of the font', readOnly: true })
      .exactOptional(),
    Style: FontStyleSchema.exactOptional(),
  })
  .meta({ description: 'The Font dto object' })

export type FontDto = z.infer<typeof FontDtoSchema>

export const ImageResponseDtoSchema = z
  .strictObject({
    ErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'If any error occurs the message will be displayed in here' })
      .exactOptional(),
    ImageBase64String: z
      .string()
      .nullable()
      .meta({
        description:
          'The Base64 encoded string that is the image file. This is a complete data uri, including media type that can be used directly as src on a img-tag e.g.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'When setting the Accept-header in the request to "application/json" the image file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "image/jpeg", "image/png" or "image/gif".',
  })

export type ImageResponseDto = z.infer<typeof ImageResponseDtoSchema>

export const PdfConcatenationRequestDtoSchema = z
  .strictObject({
    PdfDocumentsAsBase64String: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The list of Pdf documents encoded as Base64 strings.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to concatenate a list of Pdf documents to a single Pdf document.' })

export type PdfConcatenationRequestDto = z.infer<typeof PdfConcatenationRequestDtoSchema>

export const PdfResponseDtoSchema = z
  .strictObject({
    ErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'If any error occurs the message will be displayed in here' })
      .exactOptional(),
    PdfFileBase64String: z
      .string()
      .nullable()
      .meta({ description: 'The Base64 encoded string that is the pdf file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'When setting the Accept-header in the request to "application/json" the content of the pdf file will be return as Base64 encoded string. Note that converting data to Base64 encoded strings increases the response size with approximately 33%, if you can accept the a binary format it\'s better to use Accept-header "application/pdf".',
  })

export type PdfResponseDto = z.infer<typeof PdfResponseDtoSchema>

export const PdfToImageOptionsSchema = z.strictObject({
  Height: z
    .int32()
    .meta({
      description:
        'Set the height of the output image, default value is width of source document. To scale height, and keeping proportions, do not set width;',
    })
    .exactOptional(),
  HorizontalResolution: z
    .number()
    .meta({ description: 'Set the horizontal resolution, default is 96 dpi;' })
    .exactOptional(),
  ImageFormat: z
    .string()
    .nullable()
    .meta({
      description:
        'Valid options are "image/jpeg", "image/png" or "image/gif". Default is "image/png"',
    })
    .exactOptional(),
  JpegQuality: z
    .int32()
    .meta({ description: 'Sets the quality of jpeg images, range 0 to 100, default is 75' })
    .exactOptional(),
  PageNumber: z
    .int32()
    .meta({
      description: 'Which page of the pdf file to generate image from, default is first page',
    })
    .exactOptional(),
  PngCompressionLevel: z
    .int32()
    .meta({ description: 'Sets the png compression level, range 1 - 9, default is 6' })
    .exactOptional(),
  Transparent: z
    .boolean()
    .meta({
      description:
        'Keep the background of the image transparent. This setting is not available in JPEG-files, since transparency is not supported in the JPEG format.',
    })
    .exactOptional(),
  VerticalResolution: z
    .number()
    .meta({ description: 'Set the vertical resolution, default is 96 dpi;' })
    .exactOptional(),
  Width: z
    .int32()
    .meta({
      description:
        'Set the width of the output image, default value is width of source document. To scale width, and keeping proportions, do not set height;',
    })
    .exactOptional(),
})

export type PdfToImageOptions = z.infer<typeof PdfToImageOptionsSchema>

export const PdfToImageRequestDtoSchema = z.strictObject({
  Options: PdfToImageOptionsSchema.exactOptional(),
  PdfFileBase64String: z
    .string()
    .nullable()
    .meta({ description: 'The pdf file to generate image from, as Base64 encoded string.' })
    .exactOptional(),
})

export type PdfToImageRequestDto = z.infer<typeof PdfToImageRequestDtoSchema>

export const XOriginPointSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type XOriginPoint = z.infer<typeof XOriginPointSchema>

export const YOriginPointSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type YOriginPoint = z.infer<typeof YOriginPointSchema>

export const PdfWriteStringOptionsSchema = z
  .strictObject({
    Font: FontDtoSchema.exactOptional(),
    PageNumber: z
      .int32()
      .meta({ description: 'Get or set which page in the pdf to write on, default is first page.' })
      .exactOptional(),
    Text: z
      .string()
      .nullable()
      .meta({ description: 'The text to write in the pdf' })
      .exactOptional(),
    TextColor: ColorDtoSchema.exactOptional(),
    XOrigin: XOriginPointSchema.exactOptional(),
    XPosition: z
      .float32()
      .meta({
        description:
          'Get or set the X axis position on where to write string, in reference to XOrigin.',
      })
      .exactOptional(),
    YOrigin: YOriginPointSchema.exactOptional(),
    YPosition: z
      .float32()
      .meta({
        description:
          'Get or set the Y axis position on where to write string, in reference to YOrigin.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for writing string in pdf page;' })

export type PdfWriteStringOptions = z.infer<typeof PdfWriteStringOptionsSchema>

export const PdfWriteStringRequestDtoSchema = z
  .strictObject({
    FontFileBase64String: z
      .string()
      .nullable()
      .meta({
        description:
          'System fonts are available, but you can provide your own font file to be embedded in the pdf document. Send font as Base64 encoded string.',
      })
      .exactOptional(),
    Options: PdfWriteStringOptionsSchema.exactOptional(),
    PdfFileBase64String: z
      .string()
      .nullable()
      .meta({ description: 'The pdf file to add text to, as Base64 encoded string.' })
      .exactOptional(),
  })
  .meta({ description: 'The request dto object to write a string on pdf page' })

export type PdfWriteStringRequestDto = z.infer<typeof PdfWriteStringRequestDtoSchema>

export const WkHtmlToPdfRequestDtoSchema = z
  .strictObject({
    HtmlBase64String: z
      .string()
      .nullable()
      .meta({
        description:
          'Base64 encoded string with html. If property Url is set, it will be used, not HtmlBase64String.',
      })
      .exactOptional(),
    Resources: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'This is a set of key-value pairs of digital resources like images that is referenced in the HtmlBase64String document. It uses the filename including relative path as key and the data is provided as a Base64 encoded string.',
      })
      .exactOptional(),
    Url: z
      .string()
      .nullable()
      .meta({
        description:
          'The url to generate pdf from. Url has precedence over HtmlBase64String value if both are set.',
      })
      .exactOptional(),
    WkHtmlToPdfArguments: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Command line arguments passed to wkhtmltopdf.' })
      .exactOptional(),
  })
  .meta({
    description:
      'WkHtmlToPdfRequestDto is the data transfer object for generating a pdf using wkhtmltopdf;',
  })

export type WkHtmlToPdfRequestDto = z.infer<typeof WkHtmlToPdfRequestDtoSchema>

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
  form: z.object({
    pdfdocument1: z
      .file()
      .meta({ description: 'Add pdf files to be concatenated into single file' })
      .exactOptional(),
    pdfdocument2: z
      .file()
      .meta({ description: 'You can add more than two files in the same request' })
      .exactOptional(),
  }),
  json: PdfConcatenationRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfPdftoimageHandler = defineHandler({
  form: z.object({
    options: z
      .string()
      .meta({
        description:
          'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
      })
      .exactOptional(),
    pdfdocument: z
      .file()
      .meta({
        description: 'An entry named pdfdocument is required in the multipart/form-data request',
      })
      .exactOptional(),
  }),
  json: PdfToImageRequestDtoSchema,
  response: ImageResponseDtoSchema,
})

export const postApiPdfPdfwritestringHandler = defineHandler({
  form: z.object({
    fontfile: z
      .file()
      .meta({ description: 'Optional entry to attach your own TrueType font file to style string' })
      .exactOptional(),
    options: z
      .string()
      .meta({
        description:
          'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
      })
      .exactOptional(),
    pdfdocument: z
      .file()
      .meta({
        description: 'An entry named pdfdocument is required in the multipart/form-data request',
      })
      .exactOptional(),
  }),
  json: PdfWriteStringRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfWkhtmltopdfHandler = defineHandler({
  json: WkHtmlToPdfRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfXslfoHandler = defineHandler({
  form: z.object({
    fodocument: z
      .file()
      .meta({
        description: 'An entry named fodocument is required in the multipart/form-data request',
      })
      .exactOptional(),
    metadata: z
      .string()
      .nullable()
      .meta({ description: 'Add pdf document metadata like title, author, subject and keywords' })
      .exactOptional(),
    resources: z
      .file()
      .meta({
        description:
          'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
      })
      .exactOptional(),
  }),
  json: FoRequestDtoSchema,
  response: PdfResponseDtoSchema,
})

export const postApiPdfXslfowithtransformHandler = defineHandler({
  form: z.object({
    fodocument: z
      .file()
      .meta({
        description:
          'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
      })
      .exactOptional(),
    resources: z
      .file()
      .meta({
        description:
          'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
      })
      .exactOptional(),
    xmldatadocument: z
      .file()
      .meta({
        description:
          'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
      })
      .exactOptional(),
  }),
  json: FoTransformRequestDtoSchema,
  response: PdfResponseDtoSchema,
})
