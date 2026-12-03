import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { CityListSchema } from '../components'

export const citiesHandler = new Hono()
  .get(
    '/cities/drillers/',
    describeRoute({
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
      operationId: 'cities_drillers_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CityListSchema)) } },
          description: '',
        },
      },
      tags: ['cities'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cities/installers/',
    describeRoute({
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
      operationId: 'cities_installers_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CityListSchema)) } },
          description: '',
        },
      },
      tags: ['cities'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
