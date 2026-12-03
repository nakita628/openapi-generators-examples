import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EnvVarValueSchema, AccountSetupSchema, AccountUpdateSetupSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          context_name: v.picklist([
            'all',
            'dev',
            'dev-server',
            'branch-deploy',
            'deploy-preview',
            'production',
          ]),
          scope: v.picklist(['builds', 'functions', 'runtime', 'post-processing']),
          site_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/env',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('query', v.partial(v.object({ site_id: v.string() }))),
    sValidator(
      'json',
      v.array(
        v.partial(
          v.object({
            key: v.pipe(
              v.string(),
              v.description(
                'The existing or new name of the key, if you wish to rename it (case-sensitive)',
              ),
            ),
            scopes: v.pipe(
              v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
              v.description(
                'The scopes that this environment variable is set to (Pro plans and above)',
              ),
            ),
            values: v.array(EnvVarValueSchema),
            is_secret: v.pipe(
              v.boolean(),
              v.description(
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
              ),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/env/:key',
    sValidator('param', v.object({ account_id: v.string(), key: v.string() })),
    sValidator('query', v.partial(v.object({ site_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id/env/:key',
    sValidator('param', v.object({ account_id: v.string(), key: v.string() })),
    sValidator('query', v.partial(v.object({ site_id: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          key: v.pipe(
            v.string(),
            v.description(
              'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            ),
          ),
          scopes: v.pipe(
            v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
            v.description(
              'The scopes that this environment variable is set to (Pro plans and above)',
            ),
          ),
          values: v.array(EnvVarValueSchema),
          is_secret: v.pipe(
            v.boolean(),
            v.description(
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key',
    sValidator('param', v.object({ account_id: v.string(), key: v.string() })),
    sValidator('query', v.partial(v.object({ site_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id/env/:key',
    sValidator('param', v.object({ account_id: v.string(), key: v.string() })),
    sValidator('query', v.partial(v.object({ site_id: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          context: v.pipe(
            v.picklist([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
              'branch',
            ]),
            v.description(
              'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            ),
          ),
          context_parameter: v.pipe(
            v.string(),
            v.description(
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            ),
          ),
          value: v.pipe(v.string(), v.description("The environment variable's unencrypted value")),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    sValidator('param', v.object({ account_id: v.string(), id: v.string(), key: v.string() })),
    sValidator('query', v.partial(v.object({ site_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/types', (c) => { throw new Error('Not implemented') })
  .get('/accounts', (c) => { throw new Error('Not implemented') })
  .post('/accounts', sValidator('json', AccountSetupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AccountUpdateSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/audit',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          log_type: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
