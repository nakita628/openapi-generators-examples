import { Hono } from 'hono'
import { getAlertmanagersHandler } from '../routes'

export const alertmanagersHandler = new Hono().get(
  '/alertmanagers',
  getAlertmanagersHandler(async (c) => { throw new Error('Not implemented') }),
)
