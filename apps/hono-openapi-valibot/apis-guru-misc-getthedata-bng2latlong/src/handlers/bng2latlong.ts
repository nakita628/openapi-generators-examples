import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const bng2latlongHandler = new Hono().get(
  '/bng2latlong/:easting/:northing',
  describeRoute({
    description:
      'Takes an OSGB36 easting and northing (British National Grid) and returns the geographically equivalent WGS84 latitude and longitude.\n#### A successful request returns the following fields:\n* status - this will be `ok`\n* easting - the easting provided in the request\n* northing - the northing provided in the request\n* latitude - the latitude of the converted coordinates\n* longitude - the longitude of the converted coordinates\n#### An unsuccessful request returns the following fields:\n* status - this will be `error`\n* error - an error message\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  easting: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [326897] }),
                  ),
                  error: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
                      ],
                    }),
                  ),
                  latitude: v.pipe(v.number(), v.metadata({ examples: [55.95271] })),
                  longitude: v.pipe(v.number(), v.metadata({ examples: [-3.17227] })),
                  northing: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [673919] }),
                  ),
                  status: v.picklist(['ok', 'error']),
                }),
              ),
            ),
          },
        },
        description:
          'A JSON object containing the original easting and northing, and the converted latitude and longitude.',
      },
    },
    summary: 'Returns latitude and longitude for the given easting and northing.',
  }),
  validator(
    'param',
    v.object({
      easting: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      northing: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
