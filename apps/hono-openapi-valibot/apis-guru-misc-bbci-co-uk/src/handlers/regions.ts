import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const regionsHandler = new Hono().get(
  '/regions',
  describeRoute({
    description: 'Get the list of all the regions TV & iPlayer.',
    operationId: 'Get_Regions_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'List all regions',
    tags: ['Regions'],
  }),
  validator('query', v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) })),
  (c) => { throw new Error('Not implemented') },
)
