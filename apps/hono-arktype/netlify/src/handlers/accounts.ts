import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnvVarValueSchema, AccountSetupSchema, AccountUpdateSetupSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    sValidator('param', type({ account_id: 'string' })),
    sValidator(
      'query',
      type({
        'context_name?':
          "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production'",
        'scope?': "'builds' | 'functions' | 'runtime' | 'post-processing'",
        'site_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/env',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('query', type({ 'site_id?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'key?': type('string').describe(
            'The existing or new name of the key, if you wish to rename it (case-sensitive)',
          ),
          'scopes?': type("'builds' | 'functions' | 'runtime' | 'post-processing'")
            .array()
            .describe('The scopes that this environment variable is set to (Pro plans and above)'),
          'values?': type(EnvVarValueSchema).array(),
          'is_secret?': type('boolean').describe(
            "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/env/:key',
    sValidator('param', type({ account_id: 'string', key: 'string' })),
    sValidator('query', type({ 'site_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id/env/:key',
    sValidator('param', type({ account_id: 'string', key: 'string' })),
    sValidator('query', type({ 'site_id?': 'string' })),
    sValidator(
      'json',
      type({
        'key?': type('string').describe(
          'The existing or new name of the key, if you wish to rename it (case-sensitive)',
        ),
        'scopes?': type("'builds' | 'functions' | 'runtime' | 'post-processing'")
          .array()
          .describe('The scopes that this environment variable is set to (Pro plans and above)'),
        'values?': type(EnvVarValueSchema).array(),
        'is_secret?': type('boolean').describe(
          "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key',
    sValidator('param', type({ account_id: 'string', key: 'string' })),
    sValidator('query', type({ 'site_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id/env/:key',
    sValidator('param', type({ account_id: 'string', key: 'string' })),
    sValidator('query', type({ 'site_id?': 'string' })),
    sValidator(
      'json',
      type({
        'context?': type(
          "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production' | 'branch'",
        ).describe(
          'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
        ),
        'context_parameter?': type('string').describe(
          'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
        ),
        'value?': type('string').describe("The environment variable's unencrypted value"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    sValidator('param', type({ account_id: 'string', id: 'string', key: 'string' })),
    sValidator('query', type({ 'site_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/types', (c) => { throw new Error('Not implemented') })
  .get('/accounts', (c) => { throw new Error('Not implemented') })
  .post('/accounts', sValidator('json', AccountSetupSchema), (c) => { throw new Error('Not implemented') })
  .get('/accounts/:account_id', sValidator('param', type({ account_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/accounts/:account_id',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', AccountUpdateSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/accounts/:account_id', sValidator('param', type({ account_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id/audit',
    sValidator('param', type({ account_id: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'log_type?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
