import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  wim_started: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Starting time of process'),
                    v.metadata({ examples: [1615914297977] }),
                  ),
                  wim_status: v.pipe(
                    v.string(),
                    v.description('Latest Status'),
                    v.metadata({ examples: ['Erfolgreiche Prüfung'] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'WiM Proess Informtion',
    tags: ['WiM (Wechselprozesse im Messwesen Strom - Status API)'],
  }),
  validator('query', v.partial(v.object({ vid: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
