import * as z from 'zod'

export const ApiResponseFailureSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description: 'The reason for the PDF generation failure',
        examples: ['Source website could not be found'],
      })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Will be false if the operation failed', examples: [false] })
      .exactOptional(),
  })
  .meta({ ref: 'ApiResponseFailure' })

export type ApiResponseFailure = z.infer<typeof ApiResponseFailureSchema>

export const ApiResponseSuccessSchema = z
  .object({
    cost: z
      .number()
      .meta({ description: 'Cost of the operation (mbIn + mbOut) * $.001', examples: [0.0007979] })
      .exactOptional(),
    mbIn: z
      .number()
      .meta({
        description: 'The amount of megabytes of bandwidth used to process the pdf',
        examples: [0.06463],
      })
      .exactOptional(),
    mbOut: z
      .number()
      .meta({
        description: 'The amount of megabytes of bandwidth generated from the resulting pdf',
        examples: [0.73327],
      })
      .exactOptional(),
    pdf: z
      .string()
      .meta({
        description: 'A url to the PDF that will exist only for 24 hours',
        examples: ['https://link-to-your-pdf'],
      })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Will be true if the operation suceeded', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'ApiResponseSuccess' })

export type ApiResponseSuccess = z.infer<typeof ApiResponseSuccessSchema>

export const ChromeAdvancedOptionsSchema = z
  .object({
    landscape: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    printBackground: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ ref: 'ChromeAdvancedOptions' })

export type ChromeAdvancedOptions = z.infer<typeof ChromeAdvancedOptionsSchema>

export const ChromeHtmlToPdfRequestSchema = z
  .object({
    fileName: z
      .string()
      .meta({ examples: ['test.pdf'] })
      .exactOptional(),
    html: z.string().meta({ examples: ['<p>Hello World</p>'] }),
    inlinePdf: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    options: ChromeAdvancedOptionsSchema.exactOptional(),
  })
  .meta({ ref: 'ChromeHtmlToPdfRequest' })

export type ChromeHtmlToPdfRequest = z.infer<typeof ChromeHtmlToPdfRequestSchema>

export const ChromeUrlToPdfRequestSchema = z
  .object({
    fileName: z
      .string()
      .meta({ examples: ['test.pdf'] })
      .exactOptional(),
    inlinePdf: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    options: ChromeAdvancedOptionsSchema.exactOptional(),
    url: z.url().meta({ examples: ['https://www.github.com'] }),
  })
  .meta({ ref: 'ChromeUrlToPdfRequest' })

export type ChromeUrlToPdfRequest = z.infer<typeof ChromeUrlToPdfRequestSchema>

export const LibreOfficeConvertRequestSchema = z
  .object({
    fileName: z
      .string()
      .meta({ examples: ['test.pdf'] })
      .exactOptional(),
    inlinePdf: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: [
          'https://www.api2pdf.com/wp-content/themes/api2pdf/assets/samples/sample-word-doc.docx',
        ],
      }),
  })
  .meta({ ref: 'LibreOfficeConvertRequest' })

export type LibreOfficeConvertRequest = z.infer<typeof LibreOfficeConvertRequestSchema>

export const MergeRequestSchema = z
  .object({
    fileName: z
      .string()
      .meta({ examples: ['test.pdf'] })
      .exactOptional(),
    inlinePdf: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    urls: z
      .array(z.string())
      .meta({ examples: [['link-to-pdf1', 'link-to-pdf2', 'link-to-pdf3']] }),
  })
  .meta({ ref: 'MergeRequest' })

export type MergeRequest = z.infer<typeof MergeRequestSchema>

export const WkHtmlToPdfAdvancedOptionsSchema = z
  .object({
    orientation: z
      .string()
      .meta({ examples: ['landscape'] })
      .exactOptional(),
    pageSize: z
      .string()
      .meta({ examples: ['A4'] })
      .exactOptional(),
  })
  .meta({ ref: 'WkHtmlToPdfAdvancedOptions' })

export type WkHtmlToPdfAdvancedOptions = z.infer<typeof WkHtmlToPdfAdvancedOptionsSchema>

export const WkHtmlToPdfHtmlToPdfRequestSchema = z
  .object({
    fileName: z
      .string()
      .meta({ examples: ['test.pdf'] })
      .exactOptional(),
    html: z.string().meta({ examples: ['<p>Hello World</p>'] }),
    inlinePdf: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    options: WkHtmlToPdfAdvancedOptionsSchema.exactOptional(),
  })
  .meta({ ref: 'WkHtmlToPdfHtmlToPdfRequest' })

export type WkHtmlToPdfHtmlToPdfRequest = z.infer<typeof WkHtmlToPdfHtmlToPdfRequestSchema>

export const WkHtmlToPdfUrlToPdfRequestSchema = z
  .object({
    fileName: z
      .string()
      .meta({ examples: ['test.pdf'] })
      .exactOptional(),
    inlinePdf: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    options: WkHtmlToPdfAdvancedOptionsSchema.exactOptional(),
    url: z.url().meta({ examples: ['https://www.github.com'] }),
  })
  .meta({ ref: 'WkHtmlToPdfUrlToPdfRequest' })

export type WkHtmlToPdfUrlToPdfRequest = z.infer<typeof WkHtmlToPdfUrlToPdfRequestSchema>

export const HeaderApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }
