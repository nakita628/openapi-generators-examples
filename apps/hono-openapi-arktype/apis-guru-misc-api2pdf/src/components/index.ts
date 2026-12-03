import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ApiResponseFailureSchema = type({
  'reason?': type('string').describe('The reason for the PDF generation failure'),
  'success?': type('boolean').describe('Will be false if the operation failed'),
}).configure({ ref: 'ApiResponseFailure' })

export type ApiResponseFailure = typeof ApiResponseFailureSchema.infer

export const ApiResponseSuccessSchema = type({
  'cost?': type('number').describe('Cost of the operation (mbIn + mbOut) * $.001'),
  'mbIn?': type('number').describe('The amount of megabytes of bandwidth used to process the pdf'),
  'mbOut?': type('number').describe(
    'The amount of megabytes of bandwidth generated from the resulting pdf',
  ),
  'pdf?': type('string').describe('A url to the PDF that will exist only for 24 hours'),
  'success?': type('boolean').describe('Will be true if the operation suceeded'),
}).configure({ ref: 'ApiResponseSuccess' })

export type ApiResponseSuccess = typeof ApiResponseSuccessSchema.infer

export const ChromeAdvancedOptionsSchema = type({
  'landscape?': 'string',
  'printBackground?': 'boolean',
}).configure({ ref: 'ChromeAdvancedOptions' })

export type ChromeAdvancedOptions = typeof ChromeAdvancedOptionsSchema.infer

export const ChromeHtmlToPdfRequestSchema = type({
  'fileName?': 'string',
  html: 'string',
  'inlinePdf?': 'boolean',
  'options?': ChromeAdvancedOptionsSchema,
}).configure({ ref: 'ChromeHtmlToPdfRequest' })

export type ChromeHtmlToPdfRequest = typeof ChromeHtmlToPdfRequestSchema.infer

export const ChromeUrlToPdfRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  'options?': ChromeAdvancedOptionsSchema,
  url: 'string.url',
}).configure({ ref: 'ChromeUrlToPdfRequest' })

export type ChromeUrlToPdfRequest = typeof ChromeUrlToPdfRequestSchema.infer

export const LibreOfficeConvertRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  url: 'string.url',
}).configure({ ref: 'LibreOfficeConvertRequest' })

export type LibreOfficeConvertRequest = typeof LibreOfficeConvertRequestSchema.infer

export const MergeRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  urls: 'string[]',
}).configure({ ref: 'MergeRequest' })

export type MergeRequest = typeof MergeRequestSchema.infer

export const WkHtmlToPdfAdvancedOptionsSchema = type({
  'orientation?': 'string',
  'pageSize?': 'string',
}).configure({ ref: 'WkHtmlToPdfAdvancedOptions' })

export type WkHtmlToPdfAdvancedOptions = typeof WkHtmlToPdfAdvancedOptionsSchema.infer

export const WkHtmlToPdfHtmlToPdfRequestSchema = type({
  'fileName?': 'string',
  html: 'string',
  'inlinePdf?': 'boolean',
  'options?': WkHtmlToPdfAdvancedOptionsSchema,
}).configure({ ref: 'WkHtmlToPdfHtmlToPdfRequest' })

export type WkHtmlToPdfHtmlToPdfRequest = typeof WkHtmlToPdfHtmlToPdfRequestSchema.infer

export const WkHtmlToPdfUrlToPdfRequestSchema = type({
  'fileName?': 'string',
  'inlinePdf?': 'boolean',
  'options?': WkHtmlToPdfAdvancedOptionsSchema,
  url: 'string.url',
}).configure({ ref: 'WkHtmlToPdfUrlToPdfRequest' })

export type WkHtmlToPdfUrlToPdfRequest = typeof WkHtmlToPdfUrlToPdfRequestSchema.infer

export const HeaderApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }
