import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema, ListingRespSchema } from '../components'

export const listingsByRegionAndDateHandler = new Hono().get(
  '/listingsByRegionAndDate',
  describeRoute({
    description:
      "See /listings2 endpoint for more flexible listing search.\nReturns listings active in a region in the given date range [startdate, endDate), or in other words dates that satisfy startDate <= X < endDate. Maximum range is 45 days \nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
    operationId: 'getListingsByRegionAndDate_listingsByRegionAndDate_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ListingRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Listings by Region and Date',
    tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      regionName: z.string(),
      modelName: z.string(),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      newCars: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
