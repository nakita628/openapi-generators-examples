import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TeamAddMemberRequestSchema,
  TeamCreateRequestSchema,
  TeamRemoveMemberRequestSchema,
  TeamSettingsUpdateRequestSchema,
  TeamUpdateRequestSchema,
} from '../components'

export const teamHandler = new Hono()
  .put(
    '/team/add_member',
    sValidator('query', type({ 'team_id?': 'string' })),
    sValidator('json', TeamAddMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/create', sValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/team/destroy', (c) => { throw new Error('Not implemented') })
  .get('/team', (c) => { throw new Error('Not implemented') })
  .put('/team', sValidator('json', TeamUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/team/info', sValidator('query', type({ 'team_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/team/invites', sValidator('query', type({ 'email_address?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/members/:team_id',
    sValidator('param', type({ team_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/remove_member', sValidator('json', TeamRemoveMemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/team/settings', sValidator('query', type({ 'team_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/team/settings',
    sValidator('query', type({ 'team_id?': 'string' })),
    sValidator('json', TeamSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/sub_teams/:team_id',
    sValidator('param', type({ team_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
