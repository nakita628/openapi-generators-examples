import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getDistanceOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postDistanceOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'html']).default('json') }),
  query: z.object({
    fromPoints: z.string(),
    toPoints: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
    maxPairs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'html']).default('json') }),
  query: z.object({
    fromPoints: z.string(),
    toPoints: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
    maxPairs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getOptimalDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postOptimalDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getOptimalRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postOptimalRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getTruckDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postTruckDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getTruckDistanceOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postTruckDistanceOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getTruckDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'html']).default('json') }),
  query: z.object({
    fromPoints: z.string(),
    toPoints: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
    maxPairs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postTruckDistanceBetweenPairsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'html']).default('json') }),
  query: z.object({
    fromPoints: z.string(),
    toPoints: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
    maxPairs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getTruckOptimalDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postTruckOptimalDirectionsOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getTruckOptimalRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postTruckOptimalRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const getTruckRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})

export const postTruckRouteOutputFormatHandler = defineHandler({
  param: z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
  query: z.object({
    points: z.string(),
    outputSRS: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(4326),
          z.literal(4269),
          z.literal(3005),
          z.literal(26907),
          z.literal(26908),
          z.literal(26909),
          z.literal(26910),
          z.literal(26911),
        ]),
      )
      .default(4326)
      .exactOptional(),
    criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
    distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
    roundTrip: z.stringbool().default(false).exactOptional(),
    departure: z.iso.datetime({ offset: true }).exactOptional(),
    correctSide: z.stringbool().default(false).exactOptional(),
    truckRouteMultiplier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    partition: z.string().default('').exactOptional(),
    disable: z.string().default('sc,tf,ev,td').exactOptional(),
    routeDescription: z.string().default('Routing results').exactOptional(),
  }),
})
