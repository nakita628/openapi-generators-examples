import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GHErrorSchema,
  InfoResponseSchema,
  RouteRequestSchema,
  RouteResponseSchema,
  VehicleProfileIdSchema,
} from '../components'

export const routeHandler = new Hono()
  .get(
    '/route',
    describeRoute({
      description:
        'The GET request is the most simple one: just specify the parameter in the URL and you are done.\nCan be tried directly in every browser.\n',
      operationId: 'getRoute',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RouteResponseSchema) } },
          description: 'Routing Result',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description:
            'Your request is not valid. For example, you specified too few or too many points.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'Authentication necessary',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'API limit reached.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'Internal server error. We get notified automatically and fix this asap.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '501': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'Only a special list of vehicles is supported.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'GET Route Endpoint',
      tags: ['Routing API'],
    }),
    validator(
      'query',
      z.object({
        point: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        point_hint: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        snap_prevention: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        vehicle: VehicleProfileIdSchema.exactOptional(),
        curbside: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['any', 'right', 'left'])),
          )
          .exactOptional(),
        turn_costs: z.stringbool().default(false).exactOptional(),
        locale: z.string().default('en').exactOptional(),
        elevation: z.stringbool().default(false).exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        optimize: z.string().default('false').exactOptional(),
        instructions: z.stringbool().default(true).exactOptional(),
        calc_points: z.stringbool().default(true).exactOptional(),
        debug: z.stringbool().default(false).exactOptional(),
        points_encoded: z.stringbool().default(true).exactOptional(),
        'ch.disable': z.stringbool().default(false).exactOptional(),
        weighting: z.string().default('fastest').exactOptional(),
        heading: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        heading_penalty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(120)
          .exactOptional(),
        pass_through: z.stringbool().default(false).exactOptional(),
        block_area: z.string().exactOptional(),
        avoid: z.string().exactOptional(),
        algorithm: z.enum(['round_trip', 'alternative_route']).exactOptional(),
        'round_trip.distance': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10000)
          .exactOptional(),
        'round_trip.seed': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'alternative_route.max_paths': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(2)
          .exactOptional(),
        'alternative_route.max_weight_factor': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1.4)
          .exactOptional(),
        'alternative_route.max_share_factor': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0.6)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route',
    describeRoute({
      description:
        'Please see the [GET endpoint](#operation/getRoute) for a simpler method on how to get started.\nIf you are familiar with POST requests and JSON then do not hesitate to continue here.\n\nEspecially when you use many locations you should get familiar with this POST endpoint as the GET endpoint\nhas an URL length limitation. Additionally the request of this POST endpoint can be compressed and can slightly\nspeed up the request.\n\nTo do a request you send JSON data. Both request scenarios GET and POST are identical except that all singular parameter names are named as their plural for a POST request.\nThe effected parameters are: `points`, `point_hints` and `snap_preventions`.\n\n**Please note that in opposite to the GET endpoint, points are specified in the order of `longitude, latitude`**.\n\nFor example `point=10,11&point=20,22` will be converted to the `points` array (plural):\n```json\n{ "points": [[11,10], [22,20]] }\n```\nNote again that also the order changes from `[latitude,longitude]` to `[longitude,latitude]`\nsimilar to [GeoJson](http://geojson.org/geojson-spec.html#examples).\n\nExample:\n```bash\ncurl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/route?key=[YOUR_KEY]" -d \'{"elevation":false,"points":[[-0.087891,51.534377],[-0.090637,51.467697]],"vehicle":"car"}\'\n```\n',
      operationId: 'postRoute',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RouteResponseSchema) } },
          description: 'Routing Result',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description:
            'Your request is not valid. For example, you specified too few or too many points.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'Authentication necessary',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'API limit reached.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'Internal server error. We get notified automatically and fix this asap.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '501': {
          content: { 'application/json': { schema: resolver(GHErrorSchema) } },
          description: 'Only a special list of vehicles is supported.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'POST Route Endpoint',
      tags: ['Routing API'],
    }),
    validator('json', RouteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route/info',
    describeRoute({
      description:
        'Use this to find out details about the supported vehicle profiles and features, or if you just need to ping the server.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InfoResponseSchema) } },
          description: 'Coverage Information',
        },
      },
      summary: 'Coverage information',
      tags: ['Routing API'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
