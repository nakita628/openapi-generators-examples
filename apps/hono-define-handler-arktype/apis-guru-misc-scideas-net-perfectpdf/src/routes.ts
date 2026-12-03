import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type('string').describe('an error message')

export type Error = typeof ErrorSchema.infer

export const ResultSchema = type('string').describe('PDF document')

export type Result = typeof ResultSchema.infer

export const InlineResponse200Schema = type(ErrorSchema).or(ResultSchema)

export type InlineResponse200 = typeof InlineResponse200Schema.infer

export const PerfectpdfApiBodySchema = type({
  api_key: type('string').describe('api key'),
  html: type('string').describe('html/css markup'),
})

export type PerfectpdfApiBody = typeof PerfectpdfApiBodySchema.infer

export const postPerfectpdfApiHandler = defineHandler({
  json: { '~standard': PerfectpdfApiBodySchema['~standard'] },
})
