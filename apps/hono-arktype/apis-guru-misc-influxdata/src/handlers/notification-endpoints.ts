import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  LabelMappingSchema,
  NotificationEndpointSchema,
  NotificationEndpointUpdateSchema,
  PostNotificationEndpointSchema,
} from '../components'

export const notificationEndpointsHandler = new Hono()
  .get(
    '/notificationEndpoints',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        orgID: 'string',
      }),
    ),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notificationEndpoints', sValidator('json', PostNotificationEndpointSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notificationEndpoints/:endpointID',
    sValidator('param', type({ endpointID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationEndpoints/:endpointID',
    sValidator('param', type({ endpointID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', NotificationEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID',
    sValidator('param', type({ endpointID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationEndpoints/:endpointID',
    sValidator('param', type({ endpointID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', NotificationEndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationEndpoints/:endpointID/labels',
    sValidator('param', type({ endpointID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationEndpoints/:endpointID/labels',
    sValidator('param', type({ endpointID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID/labels/:labelID',
    sValidator('param', type({ endpointID: 'string', labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
