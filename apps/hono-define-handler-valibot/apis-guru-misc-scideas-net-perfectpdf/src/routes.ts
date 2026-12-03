import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.string(),
  v.description('an error message'),
  v.metadata({ examples: ['Error: html empty'] }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ResultSchema = v.pipe(v.string(), v.description('PDF document'))

export type Result = v.InferOutput<typeof ResultSchema>

export const InlineResponse200Schema = v.union([ErrorSchema, ResultSchema])

export type InlineResponse200 = v.InferOutput<typeof InlineResponse200Schema>

export const PerfectpdfApiBodySchema = v.object({
  api_key: v.pipe(v.string(), v.description('api key'), v.metadata({ examples: ['abc123'] })),
  html: v.pipe(
    v.string(),
    v.description('html/css markup'),
    v.metadata({
      examples: [
        '<!doctype html><html><head><meta charset="UTF-8"><title>my title</title><script src="script.js"></script></head><body><div>My PDF</div></body></html>',
      ],
    }),
  ),
})

export type PerfectpdfApiBody = v.InferOutput<typeof PerfectpdfApiBodySchema>

export const postPerfectpdfApiHandler = defineHandler({ json: PerfectpdfApiBodySchema })
