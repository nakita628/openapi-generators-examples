import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetweatherHandler = defineHandler({
  query: z.object({ license: z.string(), city: z.string(), state: z.string() }),
  response: z.object({
    City: z.string().exactOptional(),
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    RelativeHumidity: z.string().exactOptional(),
    State: z.string().exactOptional(),
    TempC: z.string().exactOptional(),
    TempF: z.string().exactOptional(),
    VisibilityMiles: z.string().exactOptional(),
    Weather: z.string().exactOptional(),
    WindDir: z.string().exactOptional(),
    WindMPH: z.string().exactOptional(),
  }),
})
