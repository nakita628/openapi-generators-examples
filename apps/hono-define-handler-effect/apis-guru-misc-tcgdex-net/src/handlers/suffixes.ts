import { Hono } from 'hono'
import { getSuffixesHandler, getSuffixesSuffixHandler } from '../routes'

export const suffixesHandler = new Hono()
  .get(
    '/suffixes',
    getSuffixesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suffixes/:suffix',
    getSuffixesSuffixHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
