import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetweatherHandler = defineHandler({
  query: v.object({ license: v.string(), city: v.string(), state: v.string() }),
  response: v.partial(
    v.object({
      City: v.string(),
      Code: v.string(),
      Credits: v.string(),
      RelativeHumidity: v.string(),
      State: v.string(),
      TempC: v.string(),
      TempF: v.string(),
      VisibilityMiles: v.string(),
      Weather: v.string(),
      WindDir: v.string(),
      WindMPH: v.string(),
    }),
  ),
})
