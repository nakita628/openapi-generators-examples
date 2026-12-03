import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ContinentSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Continent' })

export type Continent = typeof ContinentSchema.infer

export const CountrySchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const IspSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Isp' })

export type Isp = typeof IspSchema.infer

export const SubdivisionSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Subdivision' })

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
}).configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const TimingsSchema = type({
  'connectTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'firstByteTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'responseTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
}).configure({ ref: 'Timings' })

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
}).configure({ ref: 'Proxy' })

export type Proxy = typeof ProxySchema.infer
