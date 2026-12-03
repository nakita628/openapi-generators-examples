import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const distanceHandler = new Hono()
  .get(
    '/distance/betweenPairs.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      responses: { '200': { description: 'A list of routes and their route distances/times.' } },
      summary: 'Get distance and travel time between each pair of geographic points',
      tags: ['distance'],
    }),
    validator('param', z.object({ outputFormat: z.enum(['json', 'html']).default('json') })),
    validator(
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
    '/distance/betweenPairs.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      responses: { '200': { description: 'A list of routes and their route distances/times.' } },
      summary: 'Get distance and travel time between each pair of geographic points',
      tags: ['distance'],
    }),
    validator('param', z.object({ outputFormat: z.enum(['json', 'html']).default('json') })),
    validator(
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
