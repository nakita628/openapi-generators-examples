import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RequestSchema = type({ 'ip?': 'string.ip.v4' })

export type Request = typeof RequestSchema.infer

export const ResponseSchema = type({
  'city?': 'string',
  'country?': 'string',
  'country_code?': 'string',
  'ip?': 'string.ip.v4',
  'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'state?': 'string',
  'timezone?': 'string',
  'zip?': 'string',
})

export type Response = typeof ResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-IPTWIST-TOKEN', type: 'apiKey' }

export const postHandler = defineHandler({
  json: { '~standard': RequestSchema['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})
