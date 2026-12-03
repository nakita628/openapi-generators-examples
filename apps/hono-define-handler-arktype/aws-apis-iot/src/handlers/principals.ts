import { Hono } from 'hono'
import { getPrincipalsThingsXAmznPrincipalHandler } from '../routes'

export const principalsHandler = new Hono().get(
  '/principals/things#x-amzn-principal',
  getPrincipalsThingsXAmznPrincipalHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
