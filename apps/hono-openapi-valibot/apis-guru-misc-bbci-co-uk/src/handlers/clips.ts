import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    }),
  ),
  validator(
    'query',
    v.object({
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
