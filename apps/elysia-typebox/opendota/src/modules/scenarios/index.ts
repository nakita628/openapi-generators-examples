import { Elysia, t } from 'elysia'
import { ScenariosModel } from './model'

export const scenarios = new Elysia()
  .get('/scenarios/itemTimings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScenariosModel.get_scenarios_item_timingsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scenarios'],
      summary: 'GET /scenarios/itemTimings',
      description:
        'Win rates for certain item timings on a hero for items that cost at least 1400 gold',
      operationId: 'get_scenarios_item_timings',
    },
  })
  .get('/scenarios/laneRoles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScenariosModel.get_scenarios_lane_rolesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scenarios'],
      summary: 'GET /scenarios/laneRoles',
      description: 'Win rates for heroes in certain lane roles',
      operationId: 'get_scenarios_lane_roles',
    },
  })
  .get('/scenarios/misc', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScenariosModel.get_scenarios_miscQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scenarios'],
      summary: 'GET /scenarios/misc',
      description: 'Miscellaneous team scenarios',
      operationId: 'get_scenarios_misc',
    },
  })
