import * as v from 'valibot'

export const EmptySchema = v.object({})

export type Empty = v.InferOutput<typeof EmptySchema>

export const Key2SecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
  'x-amazon-apigateway-authtype': 'custom',
}
