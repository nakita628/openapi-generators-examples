import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AlertAnnotationInfoSchema,
  AlertFilterPublicSchema,
  ChangeAlertStatusFilterInfoSchema,
  ChangeAlertStatusInfoSchema,
  ChangeAlertStatusMultipleInfoSchema,
  RaiseAlertInfoSchema,
} from '../components'

export const alertsHandler = new Hono()
  .post('/alerts', sValidator('json', RaiseAlertInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/acknowledgeAll',
    sValidator('query', type({ 'userId?': 'string' })),
    sValidator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/acknowledgeMultiple',
    sValidator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/closeAll',
    sValidator('query', type({ 'userId?': 'string' })),
    sValidator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/alerts/closeMultiple', sValidator('json', ChangeAlertStatusMultipleInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/paged',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userId?': 'string',
      }),
    ),
    sValidator('json', AlertFilterPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/report', sValidator('query', type({ 'userId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/undoAcknowledgeMultiple',
    sValidator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/undoCloseMultiple',
    sValidator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/:alertId', sValidator('param', type({ alertId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/:alertId/acknowledge',
    sValidator('param', type({ alertId: 'string' })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/annotate',
    sValidator('param', type({ alertId: 'string' })),
    sValidator('json', AlertAnnotationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/:alertId/annotations', sValidator('param', type({ alertId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/alerts/:alertId/attachments', sValidator('param', type({ alertId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    sValidator('param', type({ alertId: 'string', attachmentId: 'string' })),
    sValidator(
      'query',
      type({
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'scale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/close',
    sValidator('param', type({ alertId: 'string' })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/notifications',
    sValidator('param', type({ alertId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/:alertId/overview', sValidator('param', type({ alertId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/:alertId/undoAcknowledge',
    sValidator('param', type({ alertId: 'string' })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoClose',
    sValidator('param', type({ alertId: 'string' })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
