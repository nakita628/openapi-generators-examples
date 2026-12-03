import { Type, type Static } from 'typebox'

export const EmptySchema = Type.Object({}, { ref: 'Empty' })

export type Empty = Static<typeof EmptySchema>

export const Key2SecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
  'x-amazon-apigateway-authtype': 'custom',
}
