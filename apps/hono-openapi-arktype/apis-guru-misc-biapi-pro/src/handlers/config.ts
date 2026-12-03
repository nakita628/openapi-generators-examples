import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'search?': 'string' })),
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
                type({
                  configlogs: type(ConfigLogSchema).array(),
                  'total?': type('number').describe('total number of results'),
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
      type({
        'search?': 'string',
        'type?': 'string',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
