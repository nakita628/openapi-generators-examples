import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RequestSchema = v.partial(v.object({ ip: v.pipe(v.string(), v.ipv4()) }))

export type Request = v.InferOutput<typeof RequestSchema>

export const ResponseSchema = v.partial(
  v.object({
    city: v.string(),
    country: v.string(),
    country_code: v.string(),
    ip: v.pipe(v.string(), v.ipv4()),
    latitude: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    longitude: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    state: v.string(),
    timezone: v.string(),
    zip: v.string(),
  }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-IPTWIST-TOKEN', type: 'apiKey' }

export const postHandler = defineHandler({ json: RequestSchema, response: ResponseSchema })
