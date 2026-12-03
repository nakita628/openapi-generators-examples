import * as z from 'zod'

export const ContinentSchema = z
  .strictObject({
    code: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Continent' })

export type Continent = z.infer<typeof ContinentSchema>

export const CountrySchema = z
  .strictObject({
    code: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const IspSchema = z
  .strictObject({
    id: z.int32().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Isp' })

export type Isp = z.infer<typeof IspSchema>

export const SubdivisionSchema = z
  .strictObject({
    code: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Subdivision' })

export type Subdivision = z.infer<typeof SubdivisionSchema>

export const LocationSchema = z
  .strictObject({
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
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const TimingsSchema = z
  .strictObject({
    connectTime: z.float32().meta({ readOnly: true }).exactOptional(),
    firstByteTime: z.float32().meta({ readOnly: true }).exactOptional(),
    responseTime: z.float32().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Timings' })

export type Timings = z.infer<typeof TimingsSchema>

export const ProxySchema = z
  .strictObject({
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
  .meta({ ref: 'Proxy' })

export type Proxy = z.infer<typeof ProxySchema>
