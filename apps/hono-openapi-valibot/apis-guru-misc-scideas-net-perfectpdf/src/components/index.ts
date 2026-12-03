import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('an error message'),
    v.metadata({ examples: ['Error: html empty'] }),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ResultSchema = v.pipe(
  v.pipe(v.string(), v.description('PDF document')),
  v.metadata({ ref: 'result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const InlineResponse200Schema = v.pipe(
  v.union([ErrorSchema, ResultSchema]),
  v.metadata({ ref: 'inline_response_200' }),
)

export type InlineResponse200 = v.InferOutput<typeof InlineResponse200Schema>

export const PerfectpdfApiBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'perfectpdf_api_body' }),
)

export type PerfectpdfApiBody = v.InferOutput<typeof PerfectpdfApiBodySchema>
