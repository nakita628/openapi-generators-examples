import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BoardFieldsSchema, TrelloIDSchema, OrganizationFieldsSchema } from '../components'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    sValidator(
      'query',
      type({
        displayName: 'string',
        'desc?': 'string',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        'website?': 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/:id', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organizations/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'displayName?': 'string',
        'desc?': 'string',
        'website?': 'string',
        'prefs/associatedDomain?': 'string',
        'prefs/externalMembersDisabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'prefs/googleAppsVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'prefs/boardVisibilityRestrict/org?': 'string',
        'prefs/boardVisibilityRestrict/private?': 'string',
        'prefs/boardVisibilityRestrict/public?': 'string',
        'prefs/orgInviteRestrict?': 'string',
        'prefs/permissionLevel?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organizations/:id', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:id/:field',
    sValidator('param', type({ id: TrelloIDSchema, field: OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/:id/actions', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:id/boards',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'filter?': "'all' | 'open' | 'closed' | 'members' | 'organization' | 'public'",
        'fields?': BoardFieldsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/:id/exports', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organizations/:id/exports',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/:id/members', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organizations/:id/members',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        email: 'string.email',
        fullName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': "'admin' | 'normal'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'filter?': "'all' | 'active' | 'admin' | 'deactivated' | 'me' | 'normal'",
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships/:idMembership',
    sValidator('param', type({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/pluginData',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/tags',
    sValidator('param', type({ id: type('string').or(TrelloIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/tags',
    sValidator('param', type({ id: type('string').or(TrelloIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember',
    sValidator('param', type({ id: TrelloIDSchema, idMember: type('string').or(TrelloIDSchema) })),
    sValidator('query', type({ type: "'admin' | 'normal'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember',
    sValidator(
      'param',
      type({
        id: type(TrelloIDSchema).or(type('string').describe('Name of the organization')),
        idMember: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember/deactivated',
    sValidator('param', type({ id: TrelloIDSchema, idMember: type(TrelloIDSchema).or('string') })),
    sValidator(
      'query',
      type({
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/logo',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organizations/:id/logo', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/organizations/:id/members/:idMember/all',
    sValidator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/associatedDomain',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/orgInviteRestrict',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/tags/:idTag',
    sValidator('param', type({ id: 'string', idTag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/newBillableGuests/:idBoard',
    sValidator('param', type({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
