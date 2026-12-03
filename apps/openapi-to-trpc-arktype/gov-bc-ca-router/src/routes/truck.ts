import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const truckRouter = t.router({
  getTruckDirectionsOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDirectionsOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckDistanceOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDistanceOutputFormat: t.procedure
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
  getTruckDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'html'",
        fromPoints: 'string',
        toPoints: 'string',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'criteria?': "'shortest' | 'fastest'",
        'distanceUnit?': "'km' | 'mi'",
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': 'boolean',
        'disable?': 'string',
        'routeDescription?': 'string',
        'maxPairs?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckDistanceBetweenPairsOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'html'",
        fromPoints: 'string',
        toPoints: 'string',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'criteria?': "'shortest' | 'fastest'",
        'distanceUnit?': "'km' | 'mi'",
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': 'boolean',
        'disable?': 'string',
        'routeDescription?': 'string',
        'maxPairs?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckOptimalDirectionsOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckOptimalDirectionsOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckOptimalRouteOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckOptimalRouteOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTruckRouteOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTruckRouteOutputFormat: t.procedure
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
        'truckRouteMultiplier?': 'number.integer',
        'partition?': 'string',
        'disable?': 'string',
        'routeDescription?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
