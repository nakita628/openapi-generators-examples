import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.String({
  description: 'an error message',
  examples: ['Error: html empty'],
})

export type Error = Static<typeof ErrorSchema>

export const ResultSchema = Type.String({ description: 'PDF document' })

export type Result = Static<typeof ResultSchema>

export const InlineResponse200Schema = Type.Union([ErrorSchema, ResultSchema])

export type InlineResponse200 = Static<typeof InlineResponse200Schema>

export const PerfectpdfApiBodySchema = Type.Object({
  api_key: Type.String({ description: 'api key', examples: ['abc123'] }),
  html: Type.String({
    description: 'html/css markup',
    examples: [
      '<!doctype html><html><head><meta charset="UTF-8"><title>my title</title><script src="script.js"></script></head><body><div>My PDF</div></body></html>',
    ],
  }),
})

export type PerfectpdfApiBody = Static<typeof PerfectpdfApiBodySchema>
