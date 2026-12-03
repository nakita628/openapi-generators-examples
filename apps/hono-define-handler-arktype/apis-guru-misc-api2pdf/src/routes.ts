import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiResponseFailureSchema = type({
  'reason?': type('string').describe('The reason for the PDF generation failure'),
  'success?': type('boolean').describe('Will be false if the operation failed'),
})

export type ApiResponseFailure = typeof ApiResponseFailureSchema.infer

export const ApiResponseSuccessSchema = type({
  'cost?': type('number').describe('Cost of the operation (mbIn + mbOut) * $.001'),
  'mbIn?': type('number').describe('The amount of megabytes of bandwidth used to process the pdf'),
  'mbOut?': type('number').describe(
    'The amount of megabytes of bandwidth generated from the resulting pdf',
  ),
  'pdf?': type('string').describe('A url to the PDF that will exist only for 24 hours'),
  'success?': type('boolean').describe('Will be true if the operation suceeded'),
})

export type ApiResponseSuccess = typeof ApiResponseSuccessSchema.infer

export const ChromeAdvancedOptionsSchema = type({
  'landscape?': 'string',
  'printBackground?': 'boolean',
})

export type ChromeAdvancedOptions = typeof ChromeAdvancedOptionsSchema.infer

export const ChromeHtmlToPdfRequestSchema = type({
  'fileName?': 'string',
  html: 'string',
  'inlinePdf?': 'boolean',
  'options?': ChromeAdvancedOptionsSchema,
})

export type ChromeHtmlToPdfRequest = typeof ChromeHtmlToPdfRequestSchema.infer

export const ChromeUrlToPdfRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  'options?': ChromeAdvancedOptionsSchema,
  url: 'string.url',
})

export type ChromeUrlToPdfRequest = typeof ChromeUrlToPdfRequestSchema.infer

export const LibreOfficeConvertRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  url: 'string.url',
})

export type LibreOfficeConvertRequest = typeof LibreOfficeConvertRequestSchema.infer

export const MergeRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  urls: 'string[]',
})

export type MergeRequest = typeof MergeRequestSchema.infer

export const WkHtmlToPdfAdvancedOptionsSchema = type({
  'orientation?': 'string',
  'pageSize?': 'string',
})

export type WkHtmlToPdfAdvancedOptions = typeof WkHtmlToPdfAdvancedOptionsSchema.infer

export const WkHtmlToPdfHtmlToPdfRequestSchema = type({
  'fileName?': 'string',
  html: 'string',
  'inlinePdf?': 'boolean',
  'options?': WkHtmlToPdfAdvancedOptionsSchema,
})

export type WkHtmlToPdfHtmlToPdfRequest = typeof WkHtmlToPdfHtmlToPdfRequestSchema.infer

export const WkHtmlToPdfUrlToPdfRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  'options?': WkHtmlToPdfAdvancedOptionsSchema,
  url: 'string.url',
})

export type WkHtmlToPdfUrlToPdfRequest = typeof WkHtmlToPdfUrlToPdfRequestSchema.infer

export const HeaderApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const postChromeHtmlHandler = defineHandler({
  json: { '~standard': ChromeHtmlToPdfRequestSchema['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const getChromeUrlHandler = defineHandler({
  query: { '~standard': type({ url: 'string', 'output?': 'string' })['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const postChromeUrlHandler = defineHandler({
  json: { '~standard': ChromeUrlToPdfRequestSchema['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const postLibreofficeConvertHandler = defineHandler({
  json: { '~standard': LibreOfficeConvertRequestSchema['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const postMergeHandler = defineHandler({
  json: { '~standard': MergeRequestSchema['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const postWkhtmltopdfHtmlHandler = defineHandler({
  json: { '~standard': WkHtmlToPdfHtmlToPdfRequestSchema['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const getWkhtmltopdfUrlHandler = defineHandler({
  query: { '~standard': type({ url: 'string', 'output?': 'string' })['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const postWkhtmltopdfUrlHandler = defineHandler({
  json: { '~standard': WkHtmlToPdfUrlToPdfRequestSchema['~standard'] },
  response: { '~standard': ApiResponseSuccessSchema['~standard'] },
})

export const getZebraHandler = defineHandler({
  query: {
    '~standard': type({
      format: 'string',
      value: 'string',
      'showlabel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})
