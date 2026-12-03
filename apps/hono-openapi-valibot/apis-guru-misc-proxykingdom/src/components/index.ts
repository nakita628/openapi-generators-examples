import * as v from 'valibot'

export const ContinentSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Continent' }),
)

export type Continent = v.InferOutput<typeof ContinentSchema>

export const CountrySchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const IspSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Isp' }),
)

export type Isp = v.InferOutput<typeof IspSchema>

export const SubdivisionSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Subdivision' }),
)

export type Subdivision = v.InferOutput<typeof SubdivisionSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.strictObject({
      accuracyRadius: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      cityName: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      continent: ContinentSchema,
      country: CountrySchema,
      latitude: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ readOnly: true }),
      ),
      longitude: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ readOnly: true }),
      ),
      postalCode: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      subdivisions: v.pipe(v.nullable(v.array(SubdivisionSchema)), v.metadata({ readOnly: true })),
      timezone: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const TimingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      connectTime: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ readOnly: true }),
      ),
      firstByteTime: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ readOnly: true }),
      ),
      responseTime: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Timings' }),
)

export type Timings = v.InferOutput<typeof TimingsSchema>

export const ProxySchema = v.pipe(
  v.partial(
    v.strictObject({
      accessType: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      address: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      isSsl: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      isp: IspSchema,
      lastTested: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      location: LocationSchema,
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      protocol: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      timings: TimingsSchema,
      uptime: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Proxy' }),
)

export type Proxy = v.InferOutput<typeof ProxySchema>
