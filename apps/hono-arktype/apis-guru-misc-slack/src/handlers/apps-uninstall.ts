import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsUninstallHandler = new Hono().get(
  '/apps.uninstall',
  sValidator(
    'query',
    type({ 'token?': 'string', 'client_id?': 'string', 'client_secret?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
