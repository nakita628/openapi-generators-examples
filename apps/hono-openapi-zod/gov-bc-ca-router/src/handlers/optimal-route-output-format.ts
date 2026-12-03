import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const optimalRouteOutputFormatHandler = new Hono()
  .get(
    '/optimalRoute.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize distance or time',
      responses: {
        '200': {
          description:
            'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time',
        },
      },
      summary:
        'Get the optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      tags: ['route'],
    }),
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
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
  .post(
    '/optimalRoute.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize total distance or time.',
      responses: {
        '200': {
          description:
            'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      tags: ['route'],
    }),
    validator('param', z.object({ outputFormat: z.enum(['json', 'kml', 'html']).default('json') })),
    validator(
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
