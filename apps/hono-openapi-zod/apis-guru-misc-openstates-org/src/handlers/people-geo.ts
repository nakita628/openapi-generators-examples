import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      lat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Latitude of point.' }),
      lng: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Longitude of point.' }),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PersonIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional information to include in the response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  ),
  validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
