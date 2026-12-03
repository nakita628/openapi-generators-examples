import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const databasesHandler = new Hono()
  .get('/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/databases',
    sValidator(
      'json',
      type({
        name: type('string').describe('Display name (must be unique)'),
        repository_url: type('string').describe('GitHub repository URL'),
        'branch?': type('string').describe(
          "Git branch to clone (defaults to remote's default branch)",
        ),
        'personal_access_token?': type('string').describe(
          'GitHub PAT for private repos and push access',
        ),
        'git_user_name?': type('string').describe('Required when personal_access_token is set'),
        'git_user_email?': type('string').describe('Required when personal_access_token is set'),
        'sync_strategy?': type('number.integer').describe(
          'Auto-sync interval in minutes (0 = manual only)',
        ),
        'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
        'local_ops_enabled?': type('boolean').describe(
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        ),
        'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:id',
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
        'name?': type('string').describe('Display name (must be unique)'),
        'personal_access_token?': type('string').describe(
          'GitHub PAT for private repos and push access',
        ),
        'git_user_name?': type('string').describe('Required when personal_access_token is set'),
        'git_user_email?': type('string').describe('Required when personal_access_token is set'),
        'sync_strategy?': type('number.integer').describe(
          'Auto-sync interval in minutes (0 = manual only)',
        ),
        'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
        'local_ops_enabled?': type('boolean').describe(
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        ),
        'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        ),
      }).describe('All fields are optional. Unknown fields are silently ignored.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:id/sync',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
