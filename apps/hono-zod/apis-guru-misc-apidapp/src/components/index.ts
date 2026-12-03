import * as z from 'zod'

export const EmptySchema = z.object({})

export type Empty = z.infer<typeof EmptySchema>

export const Key2SecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
  'x-amazon-apigateway-authtype': 'custom',
}
