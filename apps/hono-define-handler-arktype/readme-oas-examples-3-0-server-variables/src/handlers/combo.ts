import { Hono } from 'hono'
import { putComboHandler } from '../routes'

export const comboHandler = new Hono().put(
  '/combo',
  putComboHandler(async (c) => { throw new Error('Not implemented') }),
)
