import { Hono } from 'hono'
import {
  getDigestAuthQopUserPasswdHandler,
  getDigestAuthQopUserPasswdAlgorithmHandler,
  getDigestAuthQopUserPasswdAlgorithmStaleAfterHandler,
} from '../routes'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    getDigestAuthQopUserPasswdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    getDigestAuthQopUserPasswdAlgorithmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    getDigestAuthQopUserPasswdAlgorithmStaleAfterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
