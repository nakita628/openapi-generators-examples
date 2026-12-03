import { Hono } from 'hono'
import { getLabelNameValuesHandler } from '../routes'

export const labelHandler = new Hono().get(
  '/label/:name/values',
  getLabelNameValuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
