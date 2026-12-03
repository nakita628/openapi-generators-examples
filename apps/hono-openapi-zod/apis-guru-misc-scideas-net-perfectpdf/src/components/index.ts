import * as z from 'zod'

export const ErrorSchema = z
  .string()
  .meta({ description: 'an error message', examples: ['Error: html empty'] })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ResultSchema = z.string().meta({ description: 'PDF document' }).meta({ ref: 'result' })

export type Result = z.infer<typeof ResultSchema>

export const InlineResponse200Schema = z
  .xor([ErrorSchema, ResultSchema])
  .meta({ ref: 'inline_response_200' })

export type InlineResponse200 = z.infer<typeof InlineResponse200Schema>

export const PerfectpdfApiBodySchema = z
  .object({
    api_key: z.string().meta({ description: 'api key', examples: ['abc123'] }),
    html: z
      .string()
      .meta({
        description: 'html/css markup',
        examples: [
          '<!doctype html><html><head><meta charset="UTF-8"><title>my title</title><script src="script.js"></script></head><body><div>My PDF</div></body></html>',
        ],
      }),
  })
  .meta({ ref: 'perfectpdf_api_body' })

export type PerfectpdfApiBody = z.infer<typeof PerfectpdfApiBodySchema>
