import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiResponseFailureSchema = v.partial(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description('The reason for the PDF generation failure'),
      v.metadata({ examples: ['Source website could not be found'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Will be false if the operation failed'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type ApiResponseFailure = v.InferOutput<typeof ApiResponseFailureSchema>

export const ApiResponseSuccessSchema = v.partial(
  v.object({
    cost: v.pipe(
      v.number(),
      v.description('Cost of the operation (mbIn + mbOut) * $.001'),
      v.metadata({ examples: [0.0007979] }),
    ),
    mbIn: v.pipe(
      v.number(),
      v.description('The amount of megabytes of bandwidth used to process the pdf'),
      v.metadata({ examples: [0.06463] }),
    ),
    mbOut: v.pipe(
      v.number(),
      v.description('The amount of megabytes of bandwidth generated from the resulting pdf'),
      v.metadata({ examples: [0.73327] }),
    ),
    pdf: v.pipe(
      v.string(),
      v.description('A url to the PDF that will exist only for 24 hours'),
      v.metadata({ examples: ['https://link-to-your-pdf'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Will be true if the operation suceeded'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type ApiResponseSuccess = v.InferOutput<typeof ApiResponseSuccessSchema>

export const ChromeAdvancedOptionsSchema = v.partial(
  v.object({
    landscape: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    printBackground: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type ChromeAdvancedOptions = v.InferOutput<typeof ChromeAdvancedOptionsSchema>

export const ChromeHtmlToPdfRequestSchema = v.object({
  fileName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test.pdf'] }))),
  html: v.pipe(v.string(), v.metadata({ examples: ['<p>Hello World</p>'] })),
  inlinePdf: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  options: v.optional(ChromeAdvancedOptionsSchema),
})

export type ChromeHtmlToPdfRequest = v.InferOutput<typeof ChromeHtmlToPdfRequestSchema>

export const ChromeUrlToPdfRequestSchema = v.object({
  fileName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test.pdf'] }))),
  inlinePdf: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  options: v.optional(ChromeAdvancedOptionsSchema),
  url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ examples: ['https://www.github.com'] })),
})

export type ChromeUrlToPdfRequest = v.InferOutput<typeof ChromeUrlToPdfRequestSchema>

export const LibreOfficeConvertRequestSchema = v.object({
  fileName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test.pdf'] }))),
  inlinePdf: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.metadata({
      examples: [
        'https://www.api2pdf.com/wp-content/themes/api2pdf/assets/samples/sample-word-doc.docx',
      ],
    }),
  ),
})

export type LibreOfficeConvertRequest = v.InferOutput<typeof LibreOfficeConvertRequestSchema>

export const MergeRequestSchema = v.object({
  fileName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test.pdf'] }))),
  inlinePdf: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  urls: v.pipe(
    v.array(v.string()),
    v.metadata({ examples: [['link-to-pdf1', 'link-to-pdf2', 'link-to-pdf3']] }),
  ),
})

export type MergeRequest = v.InferOutput<typeof MergeRequestSchema>

export const WkHtmlToPdfAdvancedOptionsSchema = v.partial(
  v.object({
    orientation: v.pipe(v.string(), v.metadata({ examples: ['landscape'] })),
    pageSize: v.pipe(v.string(), v.metadata({ examples: ['A4'] })),
  }),
)

export type WkHtmlToPdfAdvancedOptions = v.InferOutput<typeof WkHtmlToPdfAdvancedOptionsSchema>

export const WkHtmlToPdfHtmlToPdfRequestSchema = v.object({
  fileName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test.pdf'] }))),
  html: v.pipe(v.string(), v.metadata({ examples: ['<p>Hello World</p>'] })),
  inlinePdf: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  options: v.optional(WkHtmlToPdfAdvancedOptionsSchema),
})

export type WkHtmlToPdfHtmlToPdfRequest = v.InferOutput<typeof WkHtmlToPdfHtmlToPdfRequestSchema>

export const WkHtmlToPdfUrlToPdfRequestSchema = v.object({
  fileName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test.pdf'] }))),
  inlinePdf: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  options: v.optional(WkHtmlToPdfAdvancedOptionsSchema),
  url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ examples: ['https://www.github.com'] })),
})

export type WkHtmlToPdfUrlToPdfRequest = v.InferOutput<typeof WkHtmlToPdfUrlToPdfRequestSchema>

export const HeaderApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const postChromeHtmlHandler = defineHandler({
  json: ChromeHtmlToPdfRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const getChromeUrlHandler = defineHandler({
  query: v.object({ url: v.string(), output: v.optional(v.string()) }),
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
  query: v.object({ url: v.string(), output: v.optional(v.string()) }),
  response: ApiResponseSuccessSchema,
})

export const postWkhtmltopdfUrlHandler = defineHandler({
  json: WkHtmlToPdfUrlToPdfRequestSchema,
  response: ApiResponseSuccessSchema,
})

export const getZebraHandler = defineHandler({
  query: v.object({
    format: v.string(),
    value: v.string(),
    showlabel: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})
