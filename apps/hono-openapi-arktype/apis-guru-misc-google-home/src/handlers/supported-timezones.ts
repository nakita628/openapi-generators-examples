import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { Example14Schema } from '../components'

export const supportedTimezonesHandler = new Hono().get(
  '/supported_timezones',
  describeRoute({
    deprecated: false,
    description: 'Simply returns a list of all supported timezones.',
    operationId: 'Timezones',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              {
                display_string: 'Samoa Standard Time (Midway)',
                offset: -660,
                timezone: 'Pacific/Midway',
              },
              {
                display_string: 'Hawaii-Aleutian Standard Time (Honolulu)',
                offset: -600,
                timezone: 'Pacific/Honolulu',
              },
            ],
            schema: resolver(type(Example14Schema).array()),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Timezones',
    tags: ['Device Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
