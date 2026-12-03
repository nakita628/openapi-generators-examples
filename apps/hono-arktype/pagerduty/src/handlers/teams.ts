import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TeamSchema, NotificationSubscribableSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ team: TeamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include[]?': "'privileges'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ team: TeamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'reassignment_team?': 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/audit/records',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/escalation_policies/:escalation_policy_id',
    sValidator('param', type({ id: 'string', escalation_policy_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/escalation_policies/:escalation_policy_id',
    sValidator('param', type({ id: 'string', escalation_policy_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/members',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': "'users'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/notification_subscriptions',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:id/notification_subscriptions',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:id/notification_subscriptions/unsubscribe',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/users/:user_id',
    sValidator('param', type({ id: 'string', user_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'role?': type("'observer' | 'responder' | 'manager'").describe(
          'The role of the user on the team.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/users/:user_id',
    sValidator('param', type({ id: 'string', user_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
