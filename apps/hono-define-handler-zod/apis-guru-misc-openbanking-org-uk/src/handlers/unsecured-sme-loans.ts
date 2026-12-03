import { Hono } from 'hono'
import { getUnsecuredSmeLoansHandler, headUnsecuredSmeLoansHandler } from '../routes'

export const unsecuredSmeLoansHandler = new Hono()
  .get(
    '/unsecured-sme-loans',
    getUnsecuredSmeLoansHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/unsecured-sme-loans',
    headUnsecuredSmeLoansHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
