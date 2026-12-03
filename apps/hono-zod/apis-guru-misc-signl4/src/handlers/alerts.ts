import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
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
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    sValidator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/alerts/closeMultiple', sValidator('json', ChangeAlertStatusMultipleInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/paged',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AlertFilterPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/report',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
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
  .get('/alerts/:alertId', sValidator('param', z.object({ alertId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/:alertId/acknowledge',
    sValidator('param', z.object({ alertId: z.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/annotate',
    sValidator('param', z.object({ alertId: z.string() })),
    sValidator('json', AlertAnnotationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/annotations',
    sValidator('param', z.object({ alertId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments',
    sValidator('param', z.object({ alertId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    sValidator('param', z.object({ alertId: z.string(), attachmentId: z.string() })),
    sValidator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        scale: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/close',
    sValidator('param', z.object({ alertId: z.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/notifications',
    sValidator('param', z.object({ alertId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/overview',
    sValidator('param', z.object({ alertId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoAcknowledge',
    sValidator('param', z.object({ alertId: z.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoClose',
    sValidator('param', z.object({ alertId: z.string() })),
    sValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
