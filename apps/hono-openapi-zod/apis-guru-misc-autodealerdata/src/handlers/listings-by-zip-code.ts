import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema, ListingRespSchema } from '../components'

export const listingsByZipCodeHandler = new Hono().get(
  '/listingsByZipCode',
  describeRoute({
    description:
      "See /listings2 endpoint for more flexible listing search.\nReturns a dealer's listings over up to the last 45 days in the provided dealerhip's zip code. For example 92701.\nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
    operationId: 'listingsByZipCode_listingsByZipCode_get',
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
    summary: 'Listings by ZipCode',
    tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      zipCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      newCars: z.stringbool().default(true).exactOptional(),
      modelName: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
