import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getBng2latlongEastingNorthingHandler = defineHandler({
  param: v.object({
    easting: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    northing: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      easting: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [326897] })),
      error: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
          ],
        }),
      ),
      latitude: v.pipe(v.number(), v.metadata({ examples: [55.95271] })),
      longitude: v.pipe(v.number(), v.metadata({ examples: [-3.17227] })),
      northing: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [673919] })),
      status: v.picklist(['ok', 'error']),
    }),
  ),
})
