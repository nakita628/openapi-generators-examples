import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConfigLogSchema } from '../components'

export const configHandler = new Hono()
  .get(
    '/config',
    describeRoute({
      description: '<br><br>',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Get configuration of the API.',
      tags: ['Administration'],
    }),
    validator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config',
    describeRoute({
      description: '',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Insert/update configuration key(s)/value(s) on the API.',
      tags: ['Administration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/logs',
    describeRoute({
      description: '<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  configlogs: z.array(ConfigLogSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'configlogs',
        },
      },
      summary: 'Get configuration change history of the API.',
      tags: ['Administration'],
    }),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
