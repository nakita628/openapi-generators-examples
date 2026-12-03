import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const settingsUHandler = new Hono().get(
  '/settings_u/ruff_config',
  describeRoute({
    summary: 'get instance ruff config (unauthenticated)',
    description:
      'Returns the instance-level ruff.toml content as plain text.\nIntentionally unauthenticated so the LSP extra container can poll it\nacross any deployment topology. Responds with an empty body when the\ninstance config is unset. Ruff configuration is lint/format policy,\nnot a credential.\n',
    operationId: 'getRuffConfig',
    tags: ['setting'],
    responses: {
      '200': {
        description: 'ruff.toml content (may be empty)',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
