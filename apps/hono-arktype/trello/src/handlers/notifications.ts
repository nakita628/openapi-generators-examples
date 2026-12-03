import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BoardFieldsSchema,
  CardFieldsSchema,
  TrelloIDSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  NotificationFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'board_fields?': BoardFieldsSchema,
        'card?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'card_fields?': CardFieldsSchema,
        'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': NotificationFieldsSchema,
        'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': MemberFieldsSchema,
        'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberCreator_fields?': MemberFieldsSchema,
        'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'organization_fields?': OrganizationFieldsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/:field',
    sValidator('param', type({ id: TrelloIDSchema, field: NotificationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/all/read',
    sValidator(
      'query',
      type({
        'read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrelloIDSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id/unread',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'value?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/board',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': BoardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/card',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': CardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/list',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': ListFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/member',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/memberCreator',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/organization',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
