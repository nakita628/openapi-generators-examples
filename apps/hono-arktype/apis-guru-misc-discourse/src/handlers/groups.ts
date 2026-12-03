import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsHandler = new Hono()
  .get('/groups/:id.json', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        group: type({
          'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
          'bio_raw?': type('string').describe('About Group'),
          'default_notification_level?': 'number.integer',
          'flair_bg_color?': 'string',
          'flair_icon?': 'string',
          'flair_upload_id?': 'number.integer',
          'full_name?': 'string',
          'muted_category_ids?': 'number.integer[]',
          name: 'string',
          'owner_usernames?': type('string').describe('comma,separated'),
          'primary_group?': 'boolean',
          'public_admission?': 'boolean',
          'public_exit?': 'boolean',
          'regular_category_ids?': 'number.integer[]',
          'tracking_category_ids?': 'number.integer[]',
          'usernames?': type('string').describe('comma,separated'),
          'visibility_level?': 'number.integer',
          'watching_category_ids?': 'number.integer[]',
          'watching_first_post_category_ids?': 'number.integer[]',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:id/members.json', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id/members.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ 'usernames?': type('string').describe('comma separated list'), '+': 'reject' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id/members.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ 'usernames?': type('string').describe('comma separated list'), '+': 'reject' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
