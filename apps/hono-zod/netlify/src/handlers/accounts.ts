import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnvVarValueSchema, AccountSetupSchema, AccountUpdateSetupSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'query',
      z.object({
        context_name: z
          .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
          .exactOptional(),
        scope: z.enum(['builds', 'functions', 'runtime', 'post-processing']).exactOptional(),
        site_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/env',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    sValidator(
      'json',
      z.array(
        z.object({
          key: z
            .string()
            .meta({
              description:
                'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            })
            .exactOptional(),
          scopes: z
            .array(z.enum(['builds', 'functions', 'runtime', 'post-processing']))
            .meta({
              description:
                'The scopes that this environment variable is set to (Pro plans and above)',
            })
            .exactOptional(),
          values: z.array(EnvVarValueSchema).exactOptional(),
          is_secret: z
            .boolean()
            .meta({
              description:
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/env/:key',
    sValidator('param', z.object({ account_id: z.string(), key: z.string() })),
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id/env/:key',
    sValidator('param', z.object({ account_id: z.string(), key: z.string() })),
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        key: z
          .string()
          .meta({
            description:
              'The existing or new name of the key, if you wish to rename it (case-sensitive)',
          })
          .exactOptional(),
        scopes: z
          .array(z.enum(['builds', 'functions', 'runtime', 'post-processing']))
          .meta({
            description:
              'The scopes that this environment variable is set to (Pro plans and above)',
          })
          .exactOptional(),
        values: z.array(EnvVarValueSchema).exactOptional(),
        is_secret: z
          .boolean()
          .meta({
            description:
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key',
    sValidator('param', z.object({ account_id: z.string(), key: z.string() })),
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id/env/:key',
    sValidator('param', z.object({ account_id: z.string(), key: z.string() })),
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        context: z
          .enum([
            'all',
            'dev',
            'dev-server',
            'branch-deploy',
            'deploy-preview',
            'production',
            'branch',
          ])
          .meta({
            description:
              'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
          })
          .exactOptional(),
        context_parameter: z
          .string()
          .meta({
            description:
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: "The environment variable's unencrypted value" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    sValidator('param', z.object({ account_id: z.string(), id: z.string(), key: z.string() })),
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/types', (c) => { throw new Error('Not implemented') })
  .get('/accounts', (c) => { throw new Error('Not implemented') })
  .post('/accounts', sValidator('json', AccountSetupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('json', AccountUpdateSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/audit',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        log_type: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
