import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApiErrorSchema, GenericErrorSchema, NearbyResponseSchema } from '../components'

export const nearbyHandler = new Hono().get(
  '/nearby',
  describeRoute({
    description:
      'Retrieve all VA health facilities that are located within a specified drive time from a specified location based on address (`street_address`, `city`, `state`, and `zip`) or coordinates (`lat` and `lng`). Optional filter parameters include `drive_time` and `services[]`. \n\nResults of this operation are paginated. Responses include pagination information in the standard JSON API "links" and "meta" elements. \n\nThe "attributes" element has information about the drive-time band that contains the requested location for each facility in the response. The values of `min_time` and `max_time` are in minutes. For example, a facility returned with a matched `min_time` of 10 and `max_time` of 20 is a 10 to 20 minute drive from the requested location.\n\nTo retrieve full details for nearby facilities, see the documentation for `/facilities?ids`.',
    operationId: 'getNearbyFacilities',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(NearbyResponseSchema) } },
        description: 'Success',
      },
      '400': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Missing Required Or Ambiguous Parameters',
      },
      '401': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Missing API token',
      },
      '403': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Invalid API token',
      },
      '406': {
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        description: 'Requested format unacceptable',
      },
      '429': {
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        description: 'API rate limit exceeded',
      },
    },
    security: [{ apikey: [] }],
    summary:
      'Retrieve all VA health facilities reachable by driving within the specified time period',
    tags: ['facilities'],
  }),
  validator(
    'query',
    z.object({
      street_address: z.string().exactOptional(),
      city: z.string().exactOptional(),
      state: z.string().exactOptional(),
      zip: z.string().meta({ description: '##### or #####-####' }).exactOptional(),
      lat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      lng: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      drive_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(10),
            z.literal(20),
            z.literal(30),
            z.literal(40),
            z.literal(50),
            z.literal(60),
            z.literal(70),
            z.literal(80),
            z.literal(90),
          ]),
        )
        .default(90)
        .exactOptional(),
      'services[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
