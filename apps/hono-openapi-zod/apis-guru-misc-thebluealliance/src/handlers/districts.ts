import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DistrictListSchema, NotModifiedResponse, UnauthorizedResponse } from '../components'

export const districtsHandler = new Hono().get(
  '/districts/:year',
  describeRoute({
    description:
      'Gets a list of districts and their corresponding district key, for the given year.',
    operationId: 'getDistrictsByYear',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(DistrictListSchema)) } },
        description: 'Successful response',
        headers: {
          'Cache-Control': {
            description:
              'The `Cache-Control` header, in particular the `max-age` value, contains the number of seconds the result should be considered valid for. During this time subsequent calls should return from the local cache directly.',
            schema: { type: 'string' },
          },
          ETag: {
            description:
              'Specifies the version of the most recent response. Used by clients in the `If-None-Match` request header.',
            schema: { type: 'string' },
          },
        },
      },
      '304': NotModifiedResponse,
      '401': UnauthorizedResponse,
    },
    security: [{ apiKey: [] }],
    tags: ['district'],
  }),
  validator(
    'param',
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
