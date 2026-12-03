import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const RequestSchema = type({ 'ip?': 'string.ip.v4' }).configure({ ref: 'Request' })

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
}).configure({ ref: 'Response' })

export type Response = typeof ResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-IPTWIST-TOKEN', type: 'apiKey' }
