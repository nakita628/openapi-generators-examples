import { Schema } from 'effect'

export const ApiResponseFailureSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason for the PDF generation failure',
      jsonSchemaExamples: ['Source website could not be found'],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will be false if the operation failed',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ApiResponseFailure = Schema.Schema.Type<typeof ApiResponseFailureSchema>

export const ApiResponseSuccessSchema = Schema.Struct({
  cost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cost of the operation (mbIn + mbOut) * $.001',
      jsonSchemaExamples: [0.0007979],
    }),
  ),
  mbIn: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of megabytes of bandwidth used to process the pdf',
      jsonSchemaExamples: [0.06463],
    }),
  ),
  mbOut: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of megabytes of bandwidth generated from the resulting pdf',
      jsonSchemaExamples: [0.73327],
    }),
  ),
  pdf: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A url to the PDF that will exist only for 24 hours',
      jsonSchemaExamples: ['https://link-to-your-pdf'],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will be true if the operation suceeded',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type ApiResponseSuccess = Schema.Schema.Type<typeof ApiResponseSuccessSchema>

export const ChromeAdvancedOptionsSchema = Schema.Struct({
  landscape: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
  printBackground: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
})

export type ChromeAdvancedOptions = Schema.Schema.Type<typeof ChromeAdvancedOptionsSchema>

export const ChromeHtmlToPdfRequestSchema = Schema.Struct({
  fileName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test.pdf'] })),
  html: Schema.String.annotate({ jsonSchemaExamples: ['<p>Hello World</p>'] }),
  inlinePdf: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  options: Schema.optionalKey(ChromeAdvancedOptionsSchema),
})

export type ChromeHtmlToPdfRequest = Schema.Schema.Type<typeof ChromeHtmlToPdfRequestSchema>

export const ChromeUrlToPdfRequestSchema = Schema.Struct({
  fileName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test.pdf'] })),
  inlinePdf: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  options: Schema.optionalKey(ChromeAdvancedOptionsSchema),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    jsonSchemaExamples: ['https://www.github.com'],
  }),
})

export type ChromeUrlToPdfRequest = Schema.Schema.Type<typeof ChromeUrlToPdfRequestSchema>

export const LibreOfficeConvertRequestSchema = Schema.Struct({
  fileName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test.pdf'] })),
  inlinePdf: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    jsonSchemaExamples: [
      'https://www.api2pdf.com/wp-content/themes/api2pdf/assets/samples/sample-word-doc.docx',
    ],
  }),
})

export type LibreOfficeConvertRequest = Schema.Schema.Type<typeof LibreOfficeConvertRequestSchema>

export const MergeRequestSchema = Schema.Struct({
  fileName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test.pdf'] })),
  inlinePdf: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  urls: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [['link-to-pdf1', 'link-to-pdf2', 'link-to-pdf3']],
  }),
})

export type MergeRequest = Schema.Schema.Type<typeof MergeRequestSchema>

export const WkHtmlToPdfAdvancedOptionsSchema = Schema.Struct({
  orientation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['landscape'] })),
  pageSize: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A4'] })),
})

export type WkHtmlToPdfAdvancedOptions = Schema.Schema.Type<typeof WkHtmlToPdfAdvancedOptionsSchema>

export const WkHtmlToPdfHtmlToPdfRequestSchema = Schema.Struct({
  fileName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test.pdf'] })),
  html: Schema.String.annotate({ jsonSchemaExamples: ['<p>Hello World</p>'] }),
  inlinePdf: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  options: Schema.optionalKey(WkHtmlToPdfAdvancedOptionsSchema),
})

export type WkHtmlToPdfHtmlToPdfRequest = Schema.Schema.Type<
  typeof WkHtmlToPdfHtmlToPdfRequestSchema
>

export const WkHtmlToPdfUrlToPdfRequestSchema = Schema.Struct({
  fileName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test.pdf'] })),
  inlinePdf: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  options: Schema.optionalKey(WkHtmlToPdfAdvancedOptionsSchema),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    jsonSchemaExamples: ['https://www.github.com'],
  }),
})

export type WkHtmlToPdfUrlToPdfRequest = Schema.Schema.Type<typeof WkHtmlToPdfUrlToPdfRequestSchema>

export const HeaderApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }
