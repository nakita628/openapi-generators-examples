import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { IblSchema } from '../components'

export const clipsHandler = new Hono().get(
  '/clips/:pid',
  describeRoute({
    description: 'Get Clips',
    operationId: 'Get_Clips_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Get Clips',
    tags: ['Episodes'],
  }),
  validator(
    'param',
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
    }),
  ),
  validator(
    'query',
    z.object({
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
