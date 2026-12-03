import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      lat: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Latitude of point.'),
      ),
      lng: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Longitude of point.'),
      ),
      include: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PersonIncludeSchema),
          ),
          [],
        ),
        v.description('Additional information to include in the response.'),
      ),
      apikey: v.optional(v.string()),
    }),
  ),
  validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
