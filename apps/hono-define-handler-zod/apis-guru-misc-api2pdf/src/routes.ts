import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiResponseFailureSchema = z.object({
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

export type ApiResponseFailure = z.infer<typeof ApiResponseFailureSchema>

export const ApiResponseSuccessSchema = z.object({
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

export type ApiResponseSuccess = z.infer<typeof ApiResponseSuccessSchema>

export const ChromeAdvancedOptionsSchema = z.object({
  landscape: z
    .string()
    .meta({ examples: ['true'] })
    .exactOptional(),
  printBackground: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type ChromeAdvancedOptions = z.infer<typeof ChromeAdvancedOptionsSchema>

export const ChromeHtmlToPdfRequestSchema = z.object({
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

export type ChromeHtmlToPdfRequest = z.infer<typeof ChromeHtmlToPdfRequestSchema>

export const ChromeUrlToPdfRequestSchema = z.object({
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

export type ChromeUrlToPdfRequest = z.infer<typeof ChromeUrlToPdfRequestSchema>

export const LibreOfficeConvertRequestSchema = z.object({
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

export type LibreOfficeConvertRequest = z.infer<typeof LibreOfficeConvertRequestSchema>

export const MergeRequestSchema = z.object({
  fileName: z
    .string()
    .meta({ examples: ['test.pdf'] })
    .exactOptional(),
  inlinePdf: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  urls: z.array(z.string()).meta({ examples: [['link-to-pdf1', 'link-to-pdf2', 'link-to-pdf3']] }),
})

export type MergeRequest = z.infer<typeof MergeRequestSchema>

export const WkHtmlToPdfAdvancedOptionsSchema = z.object({
  orientation: z
    .string()
    .meta({ examples: ['landscape'] })
    .exactOptional(),
  pageSize: z
    .string()
    .meta({ examples: ['A4'] })
    .exactOptional(),
})

export type WkHtmlToPdfAdvancedOptions = z.infer<typeof WkHtmlToPdfAdvancedOptionsSchema>

export const WkHtmlToPdfHtmlToPdfRequestSchema = z.object({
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

export type WkHtmlToPdfHtmlToPdfRequest = z.infer<typeof WkHtmlToPdfHtmlToPdfRequestSchema>

export const WkHtmlToPdfUrlToPdfRequestSchema = z.object({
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

export type WkHtmlToPdfUrlToPdfRequest = z.infer<typeof WkHtmlToPdfUrlToPdfRequestSchema>

export const HeaderApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const postChromeHtmlHandler = defineHandler({
  json: ChromeHtmlToPdfRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const getChromeUrlHandler = defineHandler({
  query: z.object({ url: z.string(), output: z.string().exactOptional() }),
  response: ApiResponseSuccessSchema,
})

export const postChromeUrlHandler = defineHandler({
  json: ChromeUrlToPdfRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const postLibreofficeConvertHandler = defineHandler({
  json: LibreOfficeConvertRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const postMergeHandler = defineHandler({
  json: MergeRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const postWkhtmltopdfHtmlHandler = defineHandler({
  json: WkHtmlToPdfHtmlToPdfRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const getWkhtmltopdfUrlHandler = defineHandler({
  query: z.object({ url: z.string(), output: z.string().exactOptional() }),
  response: ApiResponseSuccessSchema,
})

export const postWkhtmltopdfUrlHandler = defineHandler({
  json: WkHtmlToPdfUrlToPdfRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const getZebraHandler = defineHandler({
  query: z.object({
    format: z.string(),
    value: z.string(),
    showlabel: z.stringbool().exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})
