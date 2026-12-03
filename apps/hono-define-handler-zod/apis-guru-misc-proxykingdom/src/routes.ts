import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ContinentSchema = z.strictObject({
  code: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type Continent = z.infer<typeof ContinentSchema>

export const CountrySchema = z.strictObject({
  code: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type Country = z.infer<typeof CountrySchema>

export const IspSchema = z.strictObject({
  id: z.int32().meta({ readOnly: true }).exactOptional(),
  name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type Isp = z.infer<typeof IspSchema>

export const SubdivisionSchema = z.strictObject({
  code: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type Subdivision = z.infer<typeof SubdivisionSchema>

export const LocationSchema = z.strictObject({
  accuracyRadius: z.int32().meta({ readOnly: true }).exactOptional(),
  cityName: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  continent: ContinentSchema.exactOptional(),
  country: CountrySchema.exactOptional(),
  latitude: z.float32().meta({ readOnly: true }).exactOptional(),
  longitude: z.float32().meta({ readOnly: true }).exactOptional(),
  postalCode: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  subdivisions: z.array(SubdivisionSchema).nullable().meta({ readOnly: true }).exactOptional(),
  timezone: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const TimingsSchema = z.strictObject({
  connectTime: z.float32().meta({ readOnly: true }).exactOptional(),
  firstByteTime: z.float32().meta({ readOnly: true }).exactOptional(),
  responseTime: z.float32().meta({ readOnly: true }).exactOptional(),
})

export type Timings = z.infer<typeof TimingsSchema>

export const ProxySchema = z.strictObject({
  accessType: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  address: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  isSsl: z.boolean().meta({ readOnly: true }).exactOptional(),
  isp: IspSchema.exactOptional(),
  lastTested: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  location: LocationSchema.exactOptional(),
  port: z.int32().meta({ readOnly: true }).exactOptional(),
  protocol: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  timings: TimingsSchema.exactOptional(),
  uptime: z.float32().meta({ readOnly: true }).exactOptional(),
})

export type Proxy = z.infer<typeof ProxySchema>

export const getProxyHandler = defineHandler({
  query: z.object({
    Token: z.string().exactOptional(),
    Address: z.string().exactOptional(),
    Port: z.string().exactOptional(),
    Protocol: z.string().exactOptional(),
    AccessType: z.string().exactOptional(),
    ResponseTime: z.string().exactOptional(),
    IsSsl: z.string().exactOptional(),
    Uptime: z.string().exactOptional(),
    Country: z.string().exactOptional(),
    Continent: z.string().exactOptional(),
    Timezone: z.string().exactOptional(),
    LastTested: z.string().exactOptional(),
  }),
  header: z.object({ correlation_id: z.string().default('d85ab6a3-51a9-4359-b9d3-41f5dffb366e') }),
  response: ProxySchema,
})
