import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DistrictListSchema, NotModifiedResponse, UnauthorizedResponse } from '../components'

export const districtsHandler = new Hono().get(
  '/districts/:year',
  describeRoute({
    description:
      'Gets a list of districts and their corresponding district key, for the given year.',
    operationId: 'getDistrictsByYear',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(DistrictListSchema)) } },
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  validator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
