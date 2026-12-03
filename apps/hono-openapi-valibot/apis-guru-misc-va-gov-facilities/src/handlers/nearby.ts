import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      street_address: v.optional(v.string()),
      city: v.optional(v.string()),
      state: v.optional(v.string()),
      zip: v.optional(v.pipe(v.string(), v.description('##### or #####-####'))),
      lat: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      lng: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      drive_time: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [10, 20, 30, 40, 50, 60, 70, 80, 90] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(10),
              v.literal(20),
              v.literal(30),
              v.literal(40),
              v.literal(50),
              v.literal(60),
              v.literal(70),
              v.literal(80),
              v.literal(90),
            ]),
          ),
          '90',
        ),
        v.metadata({ default: 90 }),
      ),
      'services[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      per_page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
