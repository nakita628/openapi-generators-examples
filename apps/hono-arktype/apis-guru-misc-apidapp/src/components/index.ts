import { type } from 'arktype'

export const EmptySchema = type({})

export type Empty = typeof EmptySchema.infer

export const Key2SecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
  'x-amazon-apigateway-authtype': 'custom',
}
