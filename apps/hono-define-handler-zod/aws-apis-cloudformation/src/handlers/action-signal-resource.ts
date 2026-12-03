import { Hono } from 'hono'
import { getActionSignalResourceHandler, postActionSignalResourceHandler } from '../routes'

export const actionSignalResourceHandler = new Hono()
  .get(
    '/#Action=SignalResource',
    getActionSignalResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SignalResource',
    postActionSignalResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
