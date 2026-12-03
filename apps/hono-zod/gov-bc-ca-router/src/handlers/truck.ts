import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const truckHandler = new Hono()
  .get(
    '/truck/directions.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/directions.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/distance.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/distance.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/distance/betweenPairs.:outputFormat',
    sValidator('param', z.object({ outputFormat: z.enum(['json', 'html']).default('json') })),
    sValidator(
      'query',
      z.object({
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/distance/betweenPairs.:outputFormat',
    sValidator('param', z.object({ outputFormat: z.enum(['json', 'html']).default('json') })),
    sValidator(
      'query',
      z.object({
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/optimalDirections.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/optimalDirections.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/optimalRoute.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/optimalRoute.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/route.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/route.:outputFormat',
    sValidator(
      'param',
      z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') }),
    ),
    sValidator(
      'query',
      z.object({
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
