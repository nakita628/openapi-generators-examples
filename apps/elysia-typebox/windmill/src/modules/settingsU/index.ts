import { Elysia, t } from 'elysia'
import { SettingsUModel } from './model'

export const settingsU = new Elysia().get('/settings_u/ruff_config', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['setting'],
    summary: 'get instance ruff config (unauthenticated)',
    description:
      'Returns the instance-level ruff.toml content as plain text.\nIntentionally unauthenticated so the LSP extra container can poll it\nacross any deployment topology. Responds with an empty body when the\ninstance config is unset. Ruff configuration is lint/format policy,\nnot a credential.\n',
    operationId: 'getRuffConfig',
  },
})
