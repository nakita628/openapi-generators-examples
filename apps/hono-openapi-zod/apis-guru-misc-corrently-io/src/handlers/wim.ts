import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                wim_started: z
                  .int()
                  .meta({ description: 'Starting time of process', examples: [1615914297977] })
                  .exactOptional(),
                wim_status: z
                  .string()
                  .meta({ description: 'Latest Status', examples: ['Erfolgreiche Prüfung'] })
                  .exactOptional(),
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
  validator('query', z.object({ vid: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
