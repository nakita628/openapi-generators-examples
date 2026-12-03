import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EnvVarValueSchema, AccountSetupSchema, AccountUpdateSetupSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        context_name: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('dev'),
            Type.Literal('dev-server'),
            Type.Literal('branch-deploy'),
            Type.Literal('deploy-preview'),
            Type.Literal('production'),
          ]),
        ),
        scope: Type.Optional(
          Type.Union([
            Type.Literal('builds'),
            Type.Literal('functions'),
            Type.Literal('runtime'),
            Type.Literal('post-processing'),
          ]),
        ),
        site_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/env',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          key: Type.Optional(
            Type.String({
              description:
                'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('builds'),
                Type.Literal('functions'),
                Type.Literal('runtime'),
                Type.Literal('post-processing'),
              ]),
              {
                description:
                  'The scopes that this environment variable is set to (Pro plans and above)',
              },
            ),
          ),
          values: Type.Optional(Type.Array(EnvVarValueSchema)),
          is_secret: Type.Optional(
            Type.Boolean({
              description:
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/env/:key',
    tbValidator('param', Type.Object({ account_id: Type.String(), key: Type.String() })),
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id/env/:key',
    tbValidator('param', Type.Object({ account_id: Type.String(), key: Type.String() })),
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.Optional(
          Type.String({
            description:
              'The existing or new name of the key, if you wish to rename it (case-sensitive)',
          }),
        ),
        scopes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('builds'),
              Type.Literal('functions'),
              Type.Literal('runtime'),
              Type.Literal('post-processing'),
            ]),
            {
              description:
                'The scopes that this environment variable is set to (Pro plans and above)',
            },
          ),
        ),
        values: Type.Optional(Type.Array(EnvVarValueSchema)),
        is_secret: Type.Optional(
          Type.Boolean({
            description:
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key',
    tbValidator('param', Type.Object({ account_id: Type.String(), key: Type.String() })),
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id/env/:key',
    tbValidator('param', Type.Object({ account_id: Type.String(), key: Type.String() })),
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        context: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('dev'),
              Type.Literal('dev-server'),
              Type.Literal('branch-deploy'),
              Type.Literal('deploy-preview'),
              Type.Literal('production'),
              Type.Literal('branch'),
            ],
            {
              description:
                'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            },
          ),
        ),
        context_parameter: Type.Optional(
          Type.String({
            description:
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
          }),
        ),
        value: Type.Optional(
          Type.String({ description: "The environment variable's unencrypted value" }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), id: Type.String(), key: Type.String() }),
    ),
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/types', (c) => { throw new Error('Not implemented') })
  .get('/accounts', (c) => { throw new Error('Not implemented') })
  .post('/accounts', tbValidator('json', AccountSetupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AccountUpdateSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/audit',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        log_type: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
