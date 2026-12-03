import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type('string').describe('an error message').configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const ResultSchema = type('string').describe('PDF document').configure({ ref: 'result' })

export type Result = typeof ResultSchema.infer

export const InlineResponse200Schema = type(ErrorSchema)
  .or(ResultSchema)
  .configure({ ref: 'inline_response_200' })

export type InlineResponse200 = typeof InlineResponse200Schema.infer

export const PerfectpdfApiBodySchema = type({
  api_key: type('string').describe('api key'),
  html: type('string').describe('html/css markup'),
}).configure({ ref: 'perfectpdf_api_body' })

export type PerfectpdfApiBody = typeof PerfectpdfApiBodySchema.infer
