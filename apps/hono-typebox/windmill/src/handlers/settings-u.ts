import { Hono } from 'hono'

export const settingsUHandler = new Hono().get('/settings_u/ruff_config', (c) => { throw new Error('Not implemented') })
