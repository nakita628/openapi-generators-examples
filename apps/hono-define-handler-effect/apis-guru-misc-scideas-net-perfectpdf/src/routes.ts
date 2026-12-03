import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorSchema = Schema.String.annotate({
  description: 'an error message',
  jsonSchemaExamples: ['Error: html empty'],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ResultSchema = Schema.String.annotate({ description: 'PDF document' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const InlineResponse200Schema = Schema.Union([ErrorSchema, ResultSchema])

export type InlineResponse200 = Schema.Schema.Type<typeof InlineResponse200Schema>

export const PerfectpdfApiBodySchema = Schema.Struct({
  api_key: Schema.String.annotate({ description: 'api key', jsonSchemaExamples: ['abc123'] }),
  html: Schema.String.annotate({
    description: 'html/css markup',
    jsonSchemaExamples: [
      '<!doctype html><html><head><meta charset="UTF-8"><title>my title</title><script src="script.js"></script></head><body><div>My PDF</div></body></html>',
    ],
  }),
})

export type PerfectpdfApiBody = Schema.Schema.Type<typeof PerfectpdfApiBodySchema>

export const postPerfectpdfApiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PerfectpdfApiBodySchema),
})
