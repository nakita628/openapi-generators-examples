import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    }),
  ),
  validator(
    'query',
    type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
