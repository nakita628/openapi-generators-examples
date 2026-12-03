import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema, PersonIncludeSchema, PersonListSchema } from '../components'

export const peopleGeoHandler = new Hono().get(
  '/people.geo',
  describeRoute({
    description:
      'Get list of people currently representing a given location.\n\n**Note:** Currently limited to state legislators and US Congress.  Governors & mayors are not included.',
    operationId: 'people_geo_people_geo_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PersonListSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'People Geo',
    tags: ['people'],
  }),
  validator(
    'query',
    type({
      lat: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Latitude of point.'),
      lng: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Longitude of point.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PersonIncludeSchema).array(),
        )
        .describe('Additional information to include in the response.'),
      'apikey?': 'string',
    }),
  ),
  validator('header', type({ 'x-api-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
