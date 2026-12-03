import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AvailabilityRequestSchema,
  AvailabilityRequestsSchema,
  ErrorSchema,
  AvailabilityResultsResponse,
} from '../components'

export const waybackHandler = new Hono()
  .get(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      z.object({
        url: z.string(),
        timestamp: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        closest: z.enum(['either', 'before', 'after']).default('either').exactOptional(),
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(200),
              z.literal(201),
              z.literal(202),
              z.literal(203),
              z.literal(204),
              z.literal(205),
              z.literal(206),
              z.literal(300),
              z.literal(301),
              z.literal(302),
              z.literal(303),
              z.literal(304),
              z.literal(305),
              z.literal(306),
              z.literal(307),
              z.literal(308),
              z.literal(400),
              z.literal(401),
              z.literal(402),
              z.literal(403),
              z.literal(404),
              z.literal(405),
              z.literal(406),
              z.literal(407),
              z.literal(408),
              z.literal(409),
              z.literal(410),
              z.literal(411),
              z.literal(412),
              z.literal(413),
              z.literal(414),
              z.literal(415),
              z.literal(416),
              z.literal(417),
              z.literal(418),
              z.literal(421),
              z.literal(426),
              z.literal(428),
              z.literal(429),
              z.literal(431),
              z.literal(500),
              z.literal(501),
              z.literal(502),
              z.literal(503),
              z.literal(504),
              z.literal(505),
              z.literal(506),
              z.literal(507),
              z.literal(511),
            ]),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      z.object({
        url: z.string(),
        timestamp: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        closest: z.enum(['either', 'before', 'after']).default('either').exactOptional(),
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(200),
              z.literal(201),
              z.literal(202),
              z.literal(203),
              z.literal(204),
              z.literal(205),
              z.literal(206),
              z.literal(300),
              z.literal(301),
              z.literal(302),
              z.literal(303),
              z.literal(304),
              z.literal(305),
              z.literal(306),
              z.literal(307),
              z.literal(308),
              z.literal(400),
              z.literal(401),
              z.literal(402),
              z.literal(403),
              z.literal(404),
              z.literal(405),
              z.literal(406),
              z.literal(407),
              z.literal(408),
              z.literal(409),
              z.literal(410),
              z.literal(411),
              z.literal(412),
              z.literal(413),
              z.literal(414),
              z.literal(415),
              z.literal(416),
              z.literal(417),
              z.literal(418),
              z.literal(421),
              z.literal(426),
              z.literal(428),
              z.literal(429),
              z.literal(431),
              z.literal(500),
              z.literal(501),
              z.literal(502),
              z.literal(503),
              z.literal(504),
              z.literal(505),
              z.literal(506),
              z.literal(507),
              z.literal(511),
            ]),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    validator('json', AvailabilityRequestsSchema),
    validator(
      'form',
      z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AvailabilityRequestSchema),
        )
        .meta({
          examples: [
            [
              { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
              { tag: '1', url: 'http://www.cnn.com/' },
              {
                tag: '2',
                timestamp: '2016-04-07T19:39:18Z',
                url: 'http://www.youcantfindthis.cat',
              },
            ],
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
