import { Hono } from 'hono'
import { getLabelTemplatesHandler, getLabelTemplatesNameHandler } from '../routes'

export const labelHandler = new Hono()
  .get(
    '/label/templates',
    getLabelTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/label/templates/:name',
    getLabelTemplatesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
