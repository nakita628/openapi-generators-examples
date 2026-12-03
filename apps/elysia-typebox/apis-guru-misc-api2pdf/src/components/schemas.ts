import { t } from 'elysia'

export const ApiResponseFailureSchema = t.Object({
  reason: t.Optional(
    t.String({
      example: 'Source website could not be found',
      description: 'The reason for the PDF generation failure',
    }),
  ),
  success: t.Optional(
    t.Boolean({ example: false, description: 'Will be false if the operation failed' }),
  ),
})

export const ApiResponseSuccessSchema = t.Object({
  cost: t.Optional(
    t.Number({ example: 0.0007979, description: 'Cost of the operation (mbIn + mbOut) * $.001' }),
  ),
  mbIn: t.Optional(
    t.Number({
      example: 0.06463,
      description: 'The amount of megabytes of bandwidth used to process the pdf',
    }),
  ),
  mbOut: t.Optional(
    t.Number({
      example: 0.73327,
      description: 'The amount of megabytes of bandwidth generated from the resulting pdf',
    }),
  ),
  pdf: t.Optional(
    t.String({
      example: 'https://link-to-your-pdf',
      description: 'A url to the PDF that will exist only for 24 hours',
    }),
  ),
  success: t.Optional(
    t.Boolean({ example: true, description: 'Will be true if the operation suceeded' }),
  ),
})

export const ChromeAdvancedOptionsSchema = t.Object({
  landscape: t.Optional(t.String({ example: 'true' })),
  printBackground: t.Optional(t.Boolean({ example: false })),
})

export const ChromeHtmlToPdfRequestSchema = t.Object({
  fileName: t.Optional(t.String({ example: 'test.pdf' })),
  html: t.String({ example: '<p>Hello World</p>' }),
  inlinePdf: t.Optional(t.Boolean({ example: true })),
  options: t.Optional(ChromeAdvancedOptionsSchema),
})

export const ChromeUrlToPdfRequestSchema = t.Object({
  fileName: t.Optional(t.String({ example: 'test.pdf' })),
  inlinePdf: t.Optional(t.Boolean({ example: true })),
  options: t.Optional(ChromeAdvancedOptionsSchema),
  url: t.String({ format: 'url', example: 'https://www.github.com' }),
})

export const LibreOfficeConvertRequestSchema = t.Object({
  fileName: t.Optional(t.String({ example: 'test.pdf' })),
  inlinePdf: t.Optional(t.Boolean({ example: true })),
  url: t.String({
    format: 'url',
    example:
      'https://www.api2pdf.com/wp-content/themes/api2pdf/assets/samples/sample-word-doc.docx',
  }),
})

export const MergeRequestSchema = t.Object({
  fileName: t.Optional(t.String({ example: 'test.pdf' })),
  inlinePdf: t.Optional(t.Boolean({ example: true })),
  urls: t.Array(t.String(), { example: ['link-to-pdf1', 'link-to-pdf2', 'link-to-pdf3'] }),
})

export const WkHtmlToPdfAdvancedOptionsSchema = t.Object({
  orientation: t.Optional(t.String({ example: 'landscape' })),
  pageSize: t.Optional(t.String({ example: 'A4' })),
})

export const WkHtmlToPdfHtmlToPdfRequestSchema = t.Object({
  fileName: t.Optional(t.String({ example: 'test.pdf' })),
  html: t.String({ example: '<p>Hello World</p>' }),
  inlinePdf: t.Optional(t.Boolean({ example: true })),
  options: t.Optional(WkHtmlToPdfAdvancedOptionsSchema),
})

export const WkHtmlToPdfUrlToPdfRequestSchema = t.Object({
  fileName: t.Optional(t.String({ example: 'test.pdf' })),
  inlinePdf: t.Optional(t.Boolean({ example: true })),
  options: t.Optional(WkHtmlToPdfAdvancedOptionsSchema),
  url: t.String({ format: 'url', example: 'https://www.github.com' }),
})
