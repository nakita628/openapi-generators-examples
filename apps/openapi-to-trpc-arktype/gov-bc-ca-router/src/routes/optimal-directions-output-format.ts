import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const optimalDirectionsOutputFormatRouter = t.router({
  getOptimalDirectionsOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'kml' | 'html'",
        points: 'string',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'criteria?': "'shortest' | 'fastest'",
        'distanceUnit?': "'km' | 'mi'",
        'roundTrip?': 'boolean',
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': 'boolean',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOptimalDirectionsOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'kml' | 'html'",
        points: 'string',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'criteria?': "'shortest' | 'fastest'",
        'distanceUnit?': "'km' | 'mi'",
        'roundTrip?': 'boolean',
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': 'boolean',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
