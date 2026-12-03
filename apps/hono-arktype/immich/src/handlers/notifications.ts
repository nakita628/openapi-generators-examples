import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  NotificationDeleteAllDtoSchema,
  NotificationLevelSchema,
  NotificationTypeSchema,
  NotificationUpdateAllDtoSchema,
  NotificationUpdateDtoSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      type({
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'level?': NotificationLevelSchema,
        'type?': NotificationTypeSchema,
        'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/notifications', sValidator('json', NotificationUpdateAllDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/notifications', sValidator('json', NotificationDeleteAllDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notifications/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', NotificationUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
