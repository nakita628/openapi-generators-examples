import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DealershipDataRespSchema, HTTPValidationErrorSchema } from '../components'

export const getDealersByIdHandler = new Hono().get(
  '/getDealersByID',
  describeRoute({
    description:
      'Premium. Dealership information using the internal ID. Returns name, address, state, zipCode, and ID for a single dealer in the same format as the /getDealers endpoint.\nDealer IDs are generally retrieved via the /getDealers or /getDealersByRegion endpoints.',
    operationId: 'getDealers_getDealersByID_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DealershipDataRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Premium. Dealers by ID',
    tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      dealerID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
