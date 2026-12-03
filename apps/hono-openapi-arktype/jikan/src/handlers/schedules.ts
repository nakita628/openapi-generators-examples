import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SchedulesSchema } from '../components'

export const schedulesHandler = new Hono().get(
  '/schedules',
  describeRoute({
    tags: ['schedules'],
    operationId: 'getSchedules',
    responses: {
      '200': {
        description: 'Returns weekly schedule',
        content: { 'application/json': { schema: resolver(SchedulesSchema) } },
      },
      '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
    },
  }),
  validator(
    'query',
    type({
      'filter?':
        "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' | 'unknown' | 'other'",
      'kids?': "'true' | 'false'",
      'sfw?': "'true' | 'false'",
      'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
