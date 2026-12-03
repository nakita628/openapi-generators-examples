import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  FacilityListSchema,
  FindFacilitiesIncludeParameterInnerSchema,
} from '../components'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  describeRoute({
    deprecated: true,
    description:
      'Provides a listing of available datacenters where you can provision Packet devices.',
    operationId: 'findFacilities',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FacilityListSchema) } },
        description: 'ok',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve all facilities',
    tags: ['Facilities'],
  }),
  validator(
    'query',
    type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
