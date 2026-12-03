import { Type, type Static } from 'typebox'

export const ApiResponseFailureSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description: 'The reason for the PDF generation failure',
        examples: ['Source website could not be found'],
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Will be false if the operation failed', examples: [false] }),
    ),
  },
  { ref: 'ApiResponseFailure' },
)

export type ApiResponseFailure = Static<typeof ApiResponseFailureSchema>

export const ApiResponseSuccessSchema = Type.Object(
  {
    cost: Type.Optional(
      Type.Number({
        description: 'Cost of the operation (mbIn + mbOut) * $.001',
        examples: [0.0007979],
      }),
    ),
    mbIn: Type.Optional(
      Type.Number({
        description: 'The amount of megabytes of bandwidth used to process the pdf',
        examples: [0.06463],
      }),
    ),
    mbOut: Type.Optional(
      Type.Number({
        description: 'The amount of megabytes of bandwidth generated from the resulting pdf',
        examples: [0.73327],
      }),
    ),
    pdf: Type.Optional(
      Type.String({
        description: 'A url to the PDF that will exist only for 24 hours',
        examples: ['https://link-to-your-pdf'],
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Will be true if the operation suceeded', examples: [true] }),
    ),
  },
  { ref: 'ApiResponseSuccess' },
)

export type ApiResponseSuccess = Static<typeof ApiResponseSuccessSchema>

export const ChromeAdvancedOptionsSchema = Type.Object(
  {
    landscape: Type.Optional(Type.String({ examples: ['true'] })),
    printBackground: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'ChromeAdvancedOptions' },
)

export type ChromeAdvancedOptions = Static<typeof ChromeAdvancedOptionsSchema>

export const ChromeHtmlToPdfRequestSchema = Type.Object(
  {
    fileName: Type.Optional(Type.String({ examples: ['test.pdf'] })),
    html: Type.String({ examples: ['<p>Hello World</p>'] }),
    inlinePdf: Type.Optional(Type.Boolean({ examples: [true] })),
    options: Type.Optional(ChromeAdvancedOptionsSchema),
  },
  { ref: 'ChromeHtmlToPdfRequest' },
)

export type ChromeHtmlToPdfRequest = Static<typeof ChromeHtmlToPdfRequestSchema>

export const ChromeUrlToPdfRequestSchema = Type.Object(
  {
    fileName: Type.Optional(Type.String({ examples: ['test.pdf'] })),
    inlinePdf: Type.Optional(Type.Boolean({ examples: [true] })),
    options: Type.Optional(ChromeAdvancedOptionsSchema),
    url: Type.String({ examples: ['https://www.github.com'] }),
  },
  { ref: 'ChromeUrlToPdfRequest' },
)

export type ChromeUrlToPdfRequest = Static<typeof ChromeUrlToPdfRequestSchema>

export const LibreOfficeConvertRequestSchema = Type.Object(
  {
    fileName: Type.Optional(Type.String({ examples: ['test.pdf'] })),
    inlinePdf: Type.Optional(Type.Boolean({ examples: [true] })),
    url: Type.String({
      examples: [
        'https://www.api2pdf.com/wp-content/themes/api2pdf/assets/samples/sample-word-doc.docx',
      ],
    }),
  },
  { ref: 'LibreOfficeConvertRequest' },
)

export type LibreOfficeConvertRequest = Static<typeof LibreOfficeConvertRequestSchema>

export const MergeRequestSchema = Type.Object(
  {
    fileName: Type.Optional(Type.String({ examples: ['test.pdf'] })),
    inlinePdf: Type.Optional(Type.Boolean({ examples: [true] })),
    urls: Type.Array(Type.String(), {
      examples: [['link-to-pdf1', 'link-to-pdf2', 'link-to-pdf3']],
    }),
  },
  { ref: 'MergeRequest' },
)

export type MergeRequest = Static<typeof MergeRequestSchema>

export const WkHtmlToPdfAdvancedOptionsSchema = Type.Object(
  {
    orientation: Type.Optional(Type.String({ examples: ['landscape'] })),
    pageSize: Type.Optional(Type.String({ examples: ['A4'] })),
  },
  { ref: 'WkHtmlToPdfAdvancedOptions' },
)

export type WkHtmlToPdfAdvancedOptions = Static<typeof WkHtmlToPdfAdvancedOptionsSchema>

export const WkHtmlToPdfHtmlToPdfRequestSchema = Type.Object(
  {
    fileName: Type.Optional(Type.String({ examples: ['test.pdf'] })),
    html: Type.String({ examples: ['<p>Hello World</p>'] }),
    inlinePdf: Type.Optional(Type.Boolean({ examples: [true] })),
    options: Type.Optional(WkHtmlToPdfAdvancedOptionsSchema),
  },
  { ref: 'WkHtmlToPdfHtmlToPdfRequest' },
)

export type WkHtmlToPdfHtmlToPdfRequest = Static<typeof WkHtmlToPdfHtmlToPdfRequestSchema>

export const WkHtmlToPdfUrlToPdfRequestSchema = Type.Object(
  {
    fileName: Type.Optional(Type.String({ examples: ['test.pdf'] })),
    inlinePdf: Type.Optional(Type.Boolean({ examples: [true] })),
    options: Type.Optional(WkHtmlToPdfAdvancedOptionsSchema),
    url: Type.String({ examples: ['https://www.github.com'] }),
  },
  { ref: 'WkHtmlToPdfUrlToPdfRequest' },
)

export type WkHtmlToPdfUrlToPdfRequest = Static<typeof WkHtmlToPdfUrlToPdfRequestSchema>

export const HeaderApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }
