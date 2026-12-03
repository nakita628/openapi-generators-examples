import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ContinentSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type Continent = typeof ContinentSchema.infer

export const CountrySchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type Country = typeof CountrySchema.infer

export const IspSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type Isp = typeof IspSchema.infer

export const SubdivisionSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type Subdivision = typeof SubdivisionSchema.infer

export const LocationSchema = type({
  'accuracyRadius?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cityName?': 'string | null',
  'continent?': ContinentSchema,
  'country?': CountrySchema,
  'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'postalCode?': 'string | null',
  'subdivisions?': type(type(SubdivisionSchema).array()).or('null'),
  'timezone?': 'string | null',
  '+': 'reject',
})

export type Location = typeof LocationSchema.infer

export const TimingsSchema = type({
  'connectTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'firstByteTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'responseTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type Timings = typeof TimingsSchema.infer

export const ProxySchema = type({
  'accessType?': 'string | null',
  'address?': 'string | null',
  'isSsl?': 'boolean',
  'isp?': IspSchema,
  'lastTested?': 'string | null',
  'location?': LocationSchema,
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'protocol?': 'string | null',
  'timings?': TimingsSchema,
  'uptime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type Proxy = typeof ProxySchema.infer

export const getProxyHandler = defineHandler({
  query: {
    '~standard': type({
      'Token?': 'string',
      'Address?': 'string',
      'Port?': 'string',
      'Protocol?': 'string',
      'AccessType?': 'string',
      'ResponseTime?': 'string',
      'IsSsl?': 'string',
      'Uptime?': 'string',
      'Country?': 'string',
      'Continent?': 'string',
      'Timezone?': 'string',
      'LastTested?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ correlation_id: 'string' })['~standard'] },
  response: { '~standard': ProxySchema['~standard'] },
})
