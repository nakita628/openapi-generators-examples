import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'easting?': 'number.integer',
                'error?': 'string',
                'latitude?': 'number',
                'longitude?': 'number',
                'northing?': 'number.integer',
                'status?': "'ok' | 'error'",
              }),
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
    type({
      easting: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      northing: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
