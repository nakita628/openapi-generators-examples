import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RequestSchema = z.object({ ip: z.ipv4().exactOptional() })

export type Request = z.infer<typeof RequestSchema>

export const ResponseSchema = z.object({
  city: z.string().exactOptional(),
  country: z.string().exactOptional(),
  country_code: z.string().exactOptional(),
  ip: z.ipv4().exactOptional(),
  latitude: z.float32().exactOptional(),
  longitude: z.float32().exactOptional(),
  state: z.string().exactOptional(),
  timezone: z.string().exactOptional(),
  zip: z.string().exactOptional(),
})

export type Response = z.infer<typeof ResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-IPTWIST-TOKEN', type: 'apiKey' }

export const postHandler = defineHandler({ json: RequestSchema, response: ResponseSchema })
