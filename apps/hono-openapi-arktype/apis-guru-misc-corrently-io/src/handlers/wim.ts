import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const wimHandler = new Hono().get(
  '/wim/status',
  describeRoute({
    description:
      'Access to status information of an existing metering change and allocation process.\n',
    operationId: 'wimstatus',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'wim_started?': type('number.integer').describe('Starting time of process'),
                'wim_status?': type('string').describe('Latest Status'),
              }),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'WiM Proess Informtion',
    tags: ['WiM (Wechselprozesse im Messwesen Strom - Status API)'],
  }),
  validator('query', type({ 'vid?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
