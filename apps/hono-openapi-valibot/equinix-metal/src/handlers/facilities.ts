import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindFacilitiesIncludeParameterInnerSchema),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindFacilitiesIncludeParameterInnerSchema),
        ),
        ['address'],
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
