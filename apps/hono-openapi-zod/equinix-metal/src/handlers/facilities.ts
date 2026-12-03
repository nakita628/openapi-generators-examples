import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindFacilitiesIncludeParameterInnerSchema),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindFacilitiesIncludeParameterInnerSchema),
        )
        .default(['address'])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
