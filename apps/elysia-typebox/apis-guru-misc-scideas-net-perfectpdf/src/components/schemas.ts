import { t } from 'elysia'

export const ErrorSchema = t.String({
  example: 'Error: html empty',
  description: 'an error message',
})

export const ResultSchema = t.String({ description: 'PDF document' })

export const InlineResponse200Schema = t.Union([ErrorSchema, ResultSchema])

export const PerfectpdfApiBodySchema = t.Object({
  api_key: t.String({ example: 'abc123', description: 'api key' }),
  html: t.String({
    example:
      '<!doctype html><html><head><meta charset="UTF-8"><title>my title</title><script src="script.js"></script></head><body><div>My PDF</div></body></html>',
    description: 'html/css markup',
  }),
})
