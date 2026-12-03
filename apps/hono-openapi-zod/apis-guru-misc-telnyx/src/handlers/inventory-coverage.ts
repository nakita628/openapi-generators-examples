import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { GenericErrorResponseResponse, InventoryCoverageResponseResponse } from '../components'

export const inventoryCoverageHandler = new Hono().get(
  '/inventory_coverage',
  describeRoute({
    description:
      'Creates an inventory coverage request. If locality, npa or national_destination_code is used in groupBy, and no region or locality filters are used, the whole paginated set is returned.',
    operationId: 'createInventoryCoverageRequest',
    responses: { '200': InventoryCoverageResponseResponse, default: GenericErrorResponseResponse },
    summary: 'Create an inventory coverage request',
    tags: ['Inventory Level'],
  }),
  validator(
    'query',
    z.object({
      'filter[npa]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Filter by npa' })
        .exactOptional(),
      'filter[nxx]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Filter by nxx' })
        .exactOptional(),
      'filter[administrative_area]': z
        .string()
        .meta({ description: 'Filter by administrative area' })
        .exactOptional(),
      'filter[number_type]': z
        .enum(['did', 'toll-free'])
        .meta({ description: 'Filter by number type' })
        .exactOptional(),
      'filter[phone_number_type]': z
        .enum(['local', 'toll_free', 'national', 'mobile', 'landline', 'shared_cost'])
        .meta({ description: 'Filter by phone number type' })
        .exactOptional(),
      'filter[country_code]': z
        .enum(['US', 'CA', 'GB'])
        .meta({ description: 'Filter by country. Defaults to US' })
        .exactOptional(),
      'filter[count]': z
        .stringbool()
        .meta({ description: 'Include count in the result' })
        .exactOptional(),
      'filter[groupBy]': z
        .enum(['rate_center', 'locality', 'npa', 'national_destination_code', 'nxx'])
        .meta({ description: 'Filter to group results' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
