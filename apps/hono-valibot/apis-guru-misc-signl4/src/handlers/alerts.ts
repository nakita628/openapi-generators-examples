import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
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
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
    sValidator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/alerts/closeMultiple', sValidator('json', ChangeAlertStatusMultipleInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/paged',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.string(),
        }),
      ),
    ),
    sValidator('json', AlertFilterPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/report',
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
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
  .get('/alerts/:alertId', sValidator('param', v.object({ alertId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/:alertId/acknowledge',
    sValidator('param', v.object({ alertId: v.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/annotate',
    sValidator('param', v.object({ alertId: v.string() })),
    sValidator('json', AlertAnnotationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/annotations',
    sValidator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments',
    sValidator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    sValidator('param', v.object({ alertId: v.string(), attachmentId: v.string() })),
    sValidator(
      'query',
      v.object({
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/close',
    sValidator('param', v.object({ alertId: v.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/notifications',
    sValidator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/overview',
    sValidator('param', v.object({ alertId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoAcknowledge',
    sValidator('param', v.object({ alertId: v.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoClose',
    sValidator('param', v.object({ alertId: v.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
