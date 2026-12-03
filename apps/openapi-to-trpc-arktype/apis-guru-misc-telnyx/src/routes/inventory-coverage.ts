import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InventoryCoverageMetadataSchema, InventoryCoverageSchema } from '../components'

const t = initTRPC.create()

export const inventoryCoverageRouter = t.router({
  getInventoryCoverage: t.procedure
    .input(
      type({
        'filter[npa]?': type('number.integer').describe('Filter by npa'),
        'filter[nxx]?': type('number.integer').describe('Filter by nxx'),
        'filter[administrative_area]?': type('string').describe('Filter by administrative area'),
        'filter[number_type]?': type("'did' | 'toll-free'").describe('Filter by number type'),
        'filter[phone_number_type]?': type(
          "'local' | 'toll_free' | 'national' | 'mobile' | 'landline' | 'shared_cost'",
        ).describe('Filter by phone number type'),
        'filter[country_code]?': type("'US' | 'CA' | 'GB'").describe(
          'Filter by country. Defaults to US',
        ),
        'filter[count]?': type('boolean').describe('Include count in the result'),
        'filter[groupBy]': type(
          "'rate_center' | 'locality' | 'npa' | 'national_destination_code' | 'nxx'",
        ).describe('Filter to group results'),
      }),
    )
    .output(
      type({
        'data?': type(InventoryCoverageSchema).array(),
        'meta?': InventoryCoverageMetadataSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
