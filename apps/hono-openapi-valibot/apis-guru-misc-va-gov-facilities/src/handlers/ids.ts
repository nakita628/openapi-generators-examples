import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApiErrorSchema, FacilitiesIdsResponseSchema, GenericErrorSchema } from '../components'

export const idsHandler = new Hono().get(
  '/ids',
  describeRoute({
    description: 'Retrieves all available facility IDs only',
    operationId: 'getFacilityIds',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FacilitiesIdsResponseSchema) } },
        description: 'Success',
      },
      '401': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Missing API token',
      },
      '403': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Invalid API token',
      },
      '406': {
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        description: 'Requested format unacceptable',
      },
      '429': {
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        description: 'API rate limit exceeded',
      },
    },
    security: [{ apikey: [] }],
    summary: 'Bulk download of all facility IDs',
    tags: ['facilities'],
  }),
  validator(
    'query',
    v.partial(v.object({ type: v.picklist(['health', 'cemetery', 'benefits', 'vet_center']) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
