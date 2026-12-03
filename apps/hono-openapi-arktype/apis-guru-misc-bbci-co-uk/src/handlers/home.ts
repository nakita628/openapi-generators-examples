import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const homeHandler = new Hono().get(
  '/home/highlights',
  describeRoute({
    description: 'Get programme highlights',
    operationId: 'Get_Programme highlights_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Get programme highlights',
    tags: ['Programmes (TLEOs)'],
  }),
  validator(
    'query',
    type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
