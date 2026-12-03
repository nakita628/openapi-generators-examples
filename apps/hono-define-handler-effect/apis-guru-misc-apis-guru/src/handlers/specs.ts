import { Hono } from 'hono'
import { getSpecsProviderApiJsonHandler, getSpecsProviderServiceApiJsonHandler } from '../routes'

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    getSpecsProviderApiJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/specs/:provider/:service/:api.json',
    getSpecsProviderServiceApiJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
